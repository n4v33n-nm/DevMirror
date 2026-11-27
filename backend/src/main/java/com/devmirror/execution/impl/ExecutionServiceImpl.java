package com.devmirror.execution.impl;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.entity.SupportedLanguage;
import com.devmirror.execution.CodeExecutionStrategy;
import com.devmirror.execution.ExecutionRequest;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionService;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.strategy.CodeExecutionStrategyResolver;
import com.devmirror.repository.SubmissionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Service implementation for code execution lifecycle management.
 * Validates execution payloads and coordinates with {@link CodeExecutionStrategyResolver}
 * and isolated execution strategies to ensure user-submitted code is executed strictly in
 * isolated Docker containers, never on the host JVM.
 */
@Service
public class ExecutionServiceImpl implements ExecutionService {

    private static final Logger log = LoggerFactory.getLogger(ExecutionServiceImpl.class);

    private final JavaExecutionSandbox javaExecutionSandbox;
    private final ExecutionProperties properties;
    private final SubmissionRepository submissionRepository;
    private final CodeExecutionStrategyResolver strategyResolver;
    private final ExecutorService executorService;

    @Autowired
    public ExecutionServiceImpl(
            JavaExecutionSandbox javaExecutionSandbox,
            ExecutionProperties properties,
            SubmissionRepository submissionRepository,
            CodeExecutionStrategyResolver strategyResolver
    ) {
        this.javaExecutionSandbox = javaExecutionSandbox;
        this.properties = properties;
        this.submissionRepository = submissionRepository;
        this.strategyResolver = strategyResolver;
        this.executorService = Executors.newFixedThreadPool(4);
    }

    /**
     * Backward-compatible constructor for testing and direct execution without repository updates or resolver.
     */
    public ExecutionServiceImpl(JavaExecutionSandbox javaExecutionSandbox, ExecutionProperties properties) {
        this(javaExecutionSandbox, properties, null, null);
    }

    public ExecutionServiceImpl(JavaExecutionSandbox javaExecutionSandbox, ExecutionProperties properties, SubmissionRepository submissionRepository) {
        this(javaExecutionSandbox, properties, submissionRepository, null);
    }

    @Override
    public boolean isLanguageSupported(String language) {
        return SupportedLanguage.isSupported(language);
    }

    @Override
    public ExecutionResult execute(ExecutionRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Execution request must not be null");
        }

        if (request.getSourceCode() == null || request.getSourceCode().isBlank()) {
            throw new IllegalArgumentException("Source code must not be null or blank");
        }

        if (request.getLanguage() == null || !isLanguageSupported(request.getLanguage())) {
            throw new IllegalArgumentException("Unsupported programming language: " + request.getLanguage());
        }

        if (properties != null && request.getSourceCode().length() > properties.getMaxSourceSize()) {
            ExecutionResult result = new ExecutionResult();
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Source code size exceeds maximum limit of " + properties.getMaxSourceSize() + " bytes");
            return result;
        }

        log.info("Dispatching execution request for submission ID {} in language '{}' to isolated sandbox.",
                request.getSubmissionId(), request.getLanguage());

        if (strategyResolver != null) {
            SupportedLanguage lang = SupportedLanguage.from(request.getLanguage());
            CodeExecutionStrategy strategy = strategyResolver.resolve(lang);
            return strategy.execute(request.getSubmissionId(), request.getSourceCode());
        }

        return javaExecutionSandbox.execute(request.getSubmissionId(), request.getSourceCode());
    }

    @Override
    public CompletableFuture<ExecutionResult> executeAsync(Long submissionId, ExecutionRequest request) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                ExecutionResult result = execute(request);
                updateSubmissionInDatabase(submissionId, result);
                return result;
            } catch (Exception e) {
                log.error("Asynchronous execution failed for submission ID {}: {}", submissionId, e.getMessage(), e);
                ExecutionResult errorResult = new ExecutionResult();
                errorResult.setStatus(ExecutionStatus.ERROR);
                errorResult.setErrorMessage("Execution failed: " + e.getMessage());
                updateSubmissionInDatabase(submissionId, errorResult);
                return errorResult;
            }
        }, executorService);
    }

    private void updateSubmissionInDatabase(Long submissionId, ExecutionResult result) {
        if (submissionRepository == null || submissionId == null) {
            return;
        }
        try {
            submissionRepository.findById(submissionId).ifPresent(submission -> {
                submission.setStatus(result.getStatus().toSubmissionStatus());
                submission.setExecutionTimeMs(result.getExecutionTimeMs());
                submission.setMemoryUsedKb(result.getMemoryUsedKb());
                submissionRepository.save(submission);
                log.info("Updated submission ID {} with execution status: {}, time: {}ms, memory: {}kb",
                        submissionId, submission.getStatus(), submission.getExecutionTimeMs(), submission.getMemoryUsedKb());
            });
        } catch (Exception e) {
            log.error("Failed to update submission ID {} in database: {}", submissionId, e.getMessage(), e);
        }
    }
}
