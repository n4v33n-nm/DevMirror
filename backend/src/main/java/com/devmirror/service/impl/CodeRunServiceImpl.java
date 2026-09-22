package com.devmirror.service.impl;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.dto.CodeRunRequest;
import com.devmirror.dto.CodeRunResponse;
import com.devmirror.entity.Problem;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionService;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.SolutionHarness;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.service.CodeRunService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Service implementation for transient code execution.
 * Validates request payload, prepares problem execution harness, and executes inside
 * the secure Docker sandbox. Strictly avoids saving any Submission records in PostgreSQL.
 */
@Service
public class CodeRunServiceImpl implements CodeRunService {

    private static final Logger log = LoggerFactory.getLogger(CodeRunServiceImpl.class);

    private final ProblemRepository problemRepository;
    private final ExecutionService executionService;
    private final JavaExecutionSandbox javaExecutionSandbox;
    private final SolutionHarness solutionHarness;
    private final ExecutionProperties properties;

    public CodeRunServiceImpl(
            ProblemRepository problemRepository,
            ExecutionService executionService,
            JavaExecutionSandbox javaExecutionSandbox,
            SolutionHarness solutionHarness,
            ExecutionProperties properties
    ) {
        this.problemRepository = problemRepository;
        this.executionService = executionService;
        this.javaExecutionSandbox = javaExecutionSandbox;
        this.solutionHarness = solutionHarness;
        this.properties = properties;
    }

    @Override
    public CodeRunResponse runCode(CodeRunRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Run code request must not be null");
        }

        if (request.getProblemId() == null) {
            throw new IllegalArgumentException("Problem ID must not be null");
        }

        Problem problem = problemRepository.findById(request.getProblemId())
                .orElseThrow(() -> new ResourceNotFoundException("Problem", "id", request.getProblemId()));

        if (request.getLanguage() == null || !executionService.isLanguageSupported(request.getLanguage())) {
            throw new IllegalArgumentException("Unsupported programming language: " + request.getLanguage());
        }

        if (request.getSourceCode() == null || request.getSourceCode().isBlank()) {
            throw new IllegalArgumentException("Source code must not be null or blank");
        }

        if (properties != null && request.getSourceCode().length() > properties.getMaxSourceSize()) {
            throw new IllegalArgumentException("Source code size exceeds maximum limit of " + properties.getMaxSourceSize() + " characters");
        }

        if (properties != null && request.getInput() != null && request.getInput().length() > properties.getMaxInputSize()) {
            throw new IllegalArgumentException("Custom input size exceeds maximum limit of " + properties.getMaxInputSize() + " characters");
        }

        log.info("Executing transient code run for problem ID: {} in language: '{}'",
                problem.getId(), request.getLanguage());

        String preparedCode = solutionHarness.prepareSourceCode(problem, request.getSourceCode());

        // Execute in Docker sandbox with custom input (submissionId is null to indicate transient execution)
        ExecutionResult executionResult = javaExecutionSandbox.execute(null, preparedCode, request.getInput());

        log.info("Transient execution completed for problem ID: {}. Status: {}, Time: {}ms, Memory: {}kb",
                problem.getId(), executionResult.getStatus(), executionResult.getExecutionTimeMs(), executionResult.getMemoryUsedKb());

        return CodeRunResponse.fromExecutionResult(executionResult);
    }
}
