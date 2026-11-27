package com.devmirror.service.impl;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.dto.CodeRunRequest;
import com.devmirror.dto.CodeRunResponse;
import com.devmirror.entity.Problem;
import com.devmirror.entity.SupportedLanguage;
import com.devmirror.entity.TestCase;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.execution.CodeExecutionStrategy;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionService;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.SolutionHarness;
import com.devmirror.execution.strategy.CodeExecutionStrategyResolver;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.service.CodeRunService;
import com.devmirror.service.OutputComparator;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service implementation for transient code execution.
 * Validates request payload, prepares problem execution harness, and executes inside
 * the secure Docker sandbox. Strictly avoids saving any Submission records in PostgreSQL.
 * Evaluates correctness against expected testcase answers when an expected output exists.
 */
@Service
public class CodeRunServiceImpl implements CodeRunService {

    private static final Logger log = LoggerFactory.getLogger(CodeRunServiceImpl.class);

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final OutputComparator outputComparator;
    private final ExecutionService executionService;
    private final JavaExecutionSandbox javaExecutionSandbox;
    private final SolutionHarness solutionHarness;
    private final ExecutionProperties properties;
    private final CodeExecutionStrategyResolver strategyResolver;

    @Autowired
    public CodeRunServiceImpl(
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            OutputComparator outputComparator,
            ExecutionService executionService,
            JavaExecutionSandbox javaExecutionSandbox,
            SolutionHarness solutionHarness,
            ExecutionProperties properties,
            CodeExecutionStrategyResolver strategyResolver
    ) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.outputComparator = outputComparator != null ? outputComparator : new OutputComparator();
        this.executionService = executionService;
        this.javaExecutionSandbox = javaExecutionSandbox;
        this.solutionHarness = solutionHarness;
        this.properties = properties;
        this.strategyResolver = strategyResolver;
    }

    public CodeRunServiceImpl(
            ProblemRepository problemRepository,
            ExecutionService executionService,
            JavaExecutionSandbox javaExecutionSandbox,
            SolutionHarness solutionHarness,
            ExecutionProperties properties,
            CodeExecutionStrategyResolver strategyResolver
    ) {
        this(problemRepository, null, null, executionService, javaExecutionSandbox, solutionHarness, properties, strategyResolver);
    }

    public CodeRunServiceImpl(
            ProblemRepository problemRepository,
            ExecutionService executionService,
            JavaExecutionSandbox javaExecutionSandbox,
            SolutionHarness solutionHarness,
            ExecutionProperties properties
    ) {
        this(problemRepository, null, null, executionService, javaExecutionSandbox, solutionHarness, properties, null);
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

        // Determine expected output if this run corresponds to a test case
        String targetExpectedOutput = null;
        String userFacingExpectedOutput = null;
        boolean isKnownTestCase = false;

        if (request.getTestCaseId() != null && testCaseRepository != null) {
            Optional<TestCase> tcOpt = testCaseRepository.findById(request.getTestCaseId());
            if (tcOpt.isPresent() && tcOpt.get().getProblem().getId().equals(problem.getId())) {
                TestCase tc = tcOpt.get();
                isKnownTestCase = true;
                targetExpectedOutput = tc.getExpectedOutput();
                if (!tc.isHidden()) {
                    userFacingExpectedOutput = tc.getExpectedOutput();
                }
            }
        }

        if (!isKnownTestCase && request.getExpectedOutput() != null && !request.getExpectedOutput().isBlank()) {
            isKnownTestCase = true;
            targetExpectedOutput = request.getExpectedOutput();
            userFacingExpectedOutput = request.getExpectedOutput();
        }

        if (!isKnownTestCase && request.getInput() != null && testCaseRepository != null) {
            List<TestCase> publicCases = testCaseRepository.findByProblemIdAndHiddenFalseOrderByIdAsc(problem.getId());
            for (TestCase tc : publicCases) {
                if (isInputMatch(tc.getInput(), request.getInput())) {
                    isKnownTestCase = true;
                    targetExpectedOutput = tc.getExpectedOutput();
                    userFacingExpectedOutput = tc.getExpectedOutput();
                    break;
                }
            }
        }

        String preparedCode = solutionHarness.prepareSourceCode(problem, request.getLanguage(), request.getSourceCode());

        // Execute in Docker sandbox with custom input (submissionId is null to indicate transient execution)
        ExecutionResult executionResult;
        if (strategyResolver != null) {
            SupportedLanguage supportedLang = SupportedLanguage.from(request.getLanguage());
            CodeExecutionStrategy strategy = strategyResolver.resolve(supportedLang);
            executionResult = strategy.execute(null, preparedCode, request.getInput());
        } else {
            executionResult = javaExecutionSandbox.execute(null, preparedCode, request.getInput());
        }

        String verdict;
        String executionStatus;
        String status;

        if (executionResult.getStatus() == ExecutionStatus.COMPILE_ERROR) {
            executionStatus = "COMPILE_ERROR";
            verdict = "COMPILE_ERROR";
            status = "COMPILE_ERROR";
        } else if (executionResult.getStatus() == ExecutionStatus.RUNTIME_ERROR) {
            executionStatus = "RUNTIME_ERROR";
            verdict = "RUNTIME_ERROR";
            status = "RUNTIME_ERROR";
        } else if (executionResult.getStatus() == ExecutionStatus.TIME_LIMIT_EXCEEDED) {
            executionStatus = "TIME_LIMIT_EXCEEDED";
            verdict = "TIME_LIMIT_EXCEEDED";
            status = "TIME_LIMIT_EXCEEDED";
        } else if (executionResult.getStatus() == ExecutionStatus.ERROR) {
            executionStatus = "ERROR";
            verdict = "ERROR";
            status = "ERROR";
        } else {
            // Execution succeeded in Docker sandbox
            executionStatus = "SUCCEEDED";
            if (isKnownTestCase && targetExpectedOutput != null) {
                boolean matched = outputComparator.compare(targetExpectedOutput, executionResult.getRuntimeOutput());
                if (matched) {
                    verdict = "ACCEPTED";
                    status = "ACCEPTED";
                } else {
                    verdict = "WRONG_ANSWER";
                    status = "WRONG_ANSWER";
                }
            } else {
                // Custom input with NO expected output
                verdict = "EXECUTED";
                status = "EXECUTED";
            }
        }

        log.info("Transient execution completed for problem ID: {}. Verdict: {}, ExecutionStatus: {}, Time: {}ms, Memory: {}kb",
                problem.getId(), verdict, executionStatus, executionResult.getExecutionTimeMs(), executionResult.getMemoryUsedKb());

        return new CodeRunResponse(
                status,
                executionStatus,
                verdict,
                executionResult.getRuntimeOutput(),
                userFacingExpectedOutput,
                executionResult.getCompilerOutput(),
                executionResult.getErrorMessage(),
                executionResult.getExecutionTimeMs(),
                executionResult.getMemoryUsedKb()
        );
    }

    private boolean isInputMatch(String input1, String input2) {
        if (input1 == null && input2 == null) return true;
        if (input1 == null || input2 == null) return false;
        if (outputComparator != null) {
            String n1 = outputComparator.normalize(input1);
            String n2 = outputComparator.normalize(input2);
            if (n1.equals(n2)) return true;
        }
        String c1 = input1.replace("\r", "").trim();
        String c2 = input2.replace("\r", "").trim();
        if (c1.equals(c2)) return true;

        String t1 = c1.replace("[", "").replace("]", "").replace(",", " ").replaceAll("\\s+", " ").trim();
        String t2 = c2.replace("[", "").replace("]", "").replace(",", " ").replaceAll("\\s+", " ").trim();
        return t1.equals(t2);
    }
}
