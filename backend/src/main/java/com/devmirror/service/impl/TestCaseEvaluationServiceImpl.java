package com.devmirror.service.impl;

import com.devmirror.dto.SubmissionResponse;
import com.devmirror.dto.SubmissionTestCaseResultResponse;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.SubmissionTestCaseResult;
import com.devmirror.entity.TestCase;
import com.devmirror.entity.TestCaseResultStatus;
import com.devmirror.entity.SupportedLanguage;
import com.devmirror.execution.CodeExecutionStrategy;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.SolutionHarness;
import com.devmirror.execution.strategy.CodeExecutionStrategyResolver;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.SubmissionTestCaseResultRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.service.OutputComparator;
import com.devmirror.service.TestCaseEvaluationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Service implementation for compiling and evaluating code submissions against test cases.
 * Enforces compilation once, isolated Docker execution per test case, deterministic output comparison,
 * early termination on failure, and safe persistence of execution metrics and test case results across
 * supported programming languages.
 */
@Service
public class TestCaseEvaluationServiceImpl implements TestCaseEvaluationService {

    private static final Logger log = LoggerFactory.getLogger(TestCaseEvaluationServiceImpl.class);

    private final TestCaseRepository testCaseRepository;
    private final SubmissionTestCaseResultRepository submissionTestCaseResultRepository;
    private final SubmissionRepository submissionRepository;
    private final JavaExecutionSandbox javaExecutionSandbox;
    private final OutputComparator outputComparator;
    private final SolutionHarness solutionHarness;
    private final CodeExecutionStrategyResolver strategyResolver;

    @Autowired
    public TestCaseEvaluationServiceImpl(
            TestCaseRepository testCaseRepository,
            SubmissionTestCaseResultRepository submissionTestCaseResultRepository,
            SubmissionRepository submissionRepository,
            JavaExecutionSandbox javaExecutionSandbox,
            OutputComparator outputComparator,
            SolutionHarness solutionHarness,
            CodeExecutionStrategyResolver strategyResolver
    ) {
        this.testCaseRepository = testCaseRepository;
        this.submissionTestCaseResultRepository = submissionTestCaseResultRepository;
        this.submissionRepository = submissionRepository;
        this.javaExecutionSandbox = javaExecutionSandbox;
        this.outputComparator = outputComparator;
        this.solutionHarness = solutionHarness;
        this.strategyResolver = strategyResolver;
    }

    /**
     * Backward-compatible constructor for testing without strategy resolver.
     */
    public TestCaseEvaluationServiceImpl(
            TestCaseRepository testCaseRepository,
            SubmissionTestCaseResultRepository submissionTestCaseResultRepository,
            SubmissionRepository submissionRepository,
            JavaExecutionSandbox javaExecutionSandbox,
            OutputComparator outputComparator,
            SolutionHarness solutionHarness
    ) {
        this(testCaseRepository, submissionTestCaseResultRepository, submissionRepository, javaExecutionSandbox, outputComparator, solutionHarness, null);
    }

    @Override
    @Transactional
    public SubmissionResponse evaluate(Submission submission) {
        if (submission == null) {
            throw new IllegalArgumentException("Submission must not be null");
        }

        Long submissionId = submission.getId();
        Problem problem = submission.getProblem();
        Long problemId = problem != null ? problem.getId() : null;

        log.info("Starting test case evaluation for submission ID: {}, problem ID: {}, language: '{}'",
                submissionId, problemId, submission.getLanguage());

        List<TestCase> testCases = problemId != null
                ? testCaseRepository.findByProblemIdOrderByIdAsc(problemId)
                : List.of();

        log.info("Retrieved {} test cases for problem ID: {}", testCases.size(), problemId);

        // Fallback for problems with no test cases configured: single standalone execution
        if (testCases.isEmpty()) {
            return evaluateWithoutTestCases(submission);
        }

        String preparedCode = solutionHarness.prepareSourceCode(problem, submission.getLanguage(), submission.getSourceCode());

        try (CompiledExecutionSession session = createExecutionSession(submissionId, submission.getLanguage(), preparedCode)) {
            // 1. Compile once inside Docker sandbox
            ExecutionResult compileResult = session.compile();

            if (compileResult.getStatus() != ExecutionStatus.ACCEPTED) {
                log.info("Compilation failed or was not accepted for submission ID: {} with status: {}",
                        submissionId, compileResult.getStatus());

                SubmissionStatus finalStatus;
                if (compileResult.getStatus() == ExecutionStatus.COMPILE_ERROR) {
                    finalStatus = SubmissionStatus.COMPILE_ERROR;
                } else if (compileResult.getStatus() == ExecutionStatus.TIME_LIMIT_EXCEEDED) {
                    finalStatus = SubmissionStatus.TIME_LIMIT_EXCEEDED;
                } else {
                    finalStatus = SubmissionStatus.ERROR;
                }

                submission.setStatus(finalStatus);
                submission.setExecutionTimeMs(compileResult.getExecutionTimeMs() != null ? compileResult.getExecutionTimeMs() : 0L);
                submissionRepository.save(submission);
                return SubmissionResponse.fromEntity(submission, 0, testCases.size(), List.of());
            }

            // 2. Evaluate each test case in isolated Docker container
            int passedTests = 0;
            long totalExecutionTimeMs = 0L;
            long maxMemoryUsedKb = 0L;
            SubmissionStatus executionErrorStatus = null;

            List<SubmissionTestCaseResult> resultsToSave = new ArrayList<>();
            List<SubmissionTestCaseResultResponse> responseResults = new ArrayList<>();

            for (int i = 0; i < testCases.size(); i++) {
                TestCase testCase = testCases.get(i);
                ExecutionResult execResult = session.executeTestCase(testCase.getInput());

                long timeMs = execResult.getExecutionTimeMs() != null ? execResult.getExecutionTimeMs() : 0L;
                long memKb = execResult.getMemoryUsedKb() != null ? execResult.getMemoryUsedKb() : 0L;
                totalExecutionTimeMs += timeMs;
                maxMemoryUsedKb = Math.max(maxMemoryUsedKb, memKb);

                TestCaseResultStatus testStatus;
                if (execResult.getStatus() == ExecutionStatus.ACCEPTED) {
                    boolean matched = outputComparator.compare(testCase.getExpectedOutput(), execResult.getRuntimeOutput());
                    if (matched) {
                        testStatus = TestCaseResultStatus.PASSED;
                        passedTests++;
                        log.debug("Submission ID: {} - TestCase ID: {} (case #{}) -> PASSED",
                                submissionId, testCase.getId(), i + 1);
                    } else {
                        testStatus = TestCaseResultStatus.WRONG_ANSWER;
                        log.debug("Submission ID: {} - TestCase ID: {} (case #{}) -> WRONG_ANSWER",
                                submissionId, testCase.getId(), i + 1);
                    }
                } else if (execResult.getStatus() == ExecutionStatus.TIME_LIMIT_EXCEEDED) {
                    testStatus = TestCaseResultStatus.TIME_LIMIT_EXCEEDED;
                    if (executionErrorStatus == null) {
                        executionErrorStatus = SubmissionStatus.TIME_LIMIT_EXCEEDED;
                    }
                    log.info("Submission ID: {} - TestCase ID: {} -> TIME_LIMIT_EXCEEDED", submissionId, testCase.getId());
                } else if (execResult.getStatus() == ExecutionStatus.RUNTIME_ERROR) {
                    testStatus = TestCaseResultStatus.RUNTIME_ERROR;
                    if (executionErrorStatus == null) {
                        executionErrorStatus = SubmissionStatus.RUNTIME_ERROR;
                    }
                    log.info("Submission ID: {} - TestCase ID: {} -> RUNTIME_ERROR", submissionId, testCase.getId());
                } else if (execResult.getStatus() == ExecutionStatus.COMPILE_ERROR) {
                    testStatus = TestCaseResultStatus.COMPILE_ERROR;
                    if (executionErrorStatus == null) {
                        executionErrorStatus = SubmissionStatus.COMPILE_ERROR;
                    }
                } else {
                    testStatus = TestCaseResultStatus.ERROR;
                    if (executionErrorStatus == null) {
                        executionErrorStatus = SubmissionStatus.ERROR;
                    }
                    log.error("Submission ID: {} - TestCase ID: {} -> ERROR: {}", submissionId, testCase.getId(), execResult.getErrorMessage());
                }

                // Record result with 1-based test case number
                SubmissionTestCaseResult resultEntity = new SubmissionTestCaseResult(
                        submission,
                        testCase,
                        testStatus,
                        execResult.getRuntimeOutput(),
                        timeMs,
                        memKb,
                        execResult.getErrorMessage()
                );
                resultsToSave.add(resultEntity);
                responseResults.add(SubmissionTestCaseResultResponse.fromEntity(resultEntity, i + 1));

                // Stop evaluation only on fatal execution errors (Runtime Error, Timeout, Compile Error, Error)
                if (executionErrorStatus != null) {
                    log.info("Terminating test evaluation for submission ID: {} after execution error on test case ID: {}",
                            submissionId, testCase.getId());
                    break;
                }
            }

            // Persist test case results in PostgreSQL
            submissionTestCaseResultRepository.saveAll(resultsToSave);

            // Compute overall submission status
            SubmissionStatus overallStatus;
            if (executionErrorStatus != null) {
                overallStatus = executionErrorStatus;
            } else if (passedTests < testCases.size()) {
                overallStatus = SubmissionStatus.WRONG_ANSWER;
            } else {
                overallStatus = SubmissionStatus.ACCEPTED;
            }

            submission.setStatus(overallStatus);
            submission.setExecutionTimeMs(totalExecutionTimeMs);
            submission.setMemoryUsedKb(maxMemoryUsedKb > 0 ? maxMemoryUsedKb : null);
            Submission updatedSubmission = submissionRepository.save(submission);

            log.info("Completed test evaluation for submission ID: {}. Final status: {}, Passed: {}/{}, Time: {}ms, Memory: {}kb",
                    submissionId, overallStatus, passedTests, testCases.size(), totalExecutionTimeMs, maxMemoryUsedKb);

            return SubmissionResponse.fromEntity(updatedSubmission, passedTests, testCases.size(), responseResults);
        }
    }

    private CompiledExecutionSession createExecutionSession(Long submissionId, String language, String preparedCode) {
        if (strategyResolver != null) {
            SupportedLanguage supportedLang = SupportedLanguage.from(language);
            CodeExecutionStrategy strategy = strategyResolver.resolve(supportedLang);
            return strategy.createSession(submissionId, preparedCode);
        }
        return javaExecutionSandbox.createSession(submissionId, preparedCode);
    }

    private SubmissionResponse evaluateWithoutTestCases(Submission submission) {
        ExecutionResult result;
        if (strategyResolver != null) {
            SupportedLanguage supportedLang = SupportedLanguage.from(submission.getLanguage());
            CodeExecutionStrategy strategy = strategyResolver.resolve(supportedLang);
            result = strategy.execute(submission.getId(), submission.getSourceCode());
        } else {
            result = javaExecutionSandbox.execute(submission.getId(), submission.getSourceCode());
        }

        SubmissionStatus status;
        if (result.getStatus() == ExecutionStatus.ACCEPTED) {
            status = SubmissionStatus.WRONG_ANSWER;
        } else {
            status = result.getStatus().toSubmissionStatus();
        }

        submission.setStatus(status);
        submission.setExecutionTimeMs(result.getExecutionTimeMs());
        submission.setMemoryUsedKb(result.getMemoryUsedKb());
        Submission updated = submissionRepository.save(submission);
        return SubmissionResponse.fromEntity(updated, 0, 0, List.of());
    }
}
