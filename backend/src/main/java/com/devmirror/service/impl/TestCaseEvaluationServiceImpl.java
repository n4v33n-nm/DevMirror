package com.devmirror.service.impl;

import com.devmirror.dto.SubmissionResponse;
import com.devmirror.dto.SubmissionTestCaseResultResponse;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.SubmissionTestCaseResult;
import com.devmirror.entity.TestCase;
import com.devmirror.entity.TestCaseResultStatus;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.SolutionHarness;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.SubmissionTestCaseResultRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.service.OutputComparator;
import com.devmirror.service.TestCaseEvaluationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Service implementation for compiling and evaluating code submissions against test cases.
 * Enforces compilation once, isolated Docker execution per test case, deterministic output comparison,
 * early termination on failure, and safe persistence of execution metrics and test case results.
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

    public TestCaseEvaluationServiceImpl(
            TestCaseRepository testCaseRepository,
            SubmissionTestCaseResultRepository submissionTestCaseResultRepository,
            SubmissionRepository submissionRepository,
            JavaExecutionSandbox javaExecutionSandbox,
            OutputComparator outputComparator,
            SolutionHarness solutionHarness
    ) {
        this.testCaseRepository = testCaseRepository;
        this.submissionTestCaseResultRepository = submissionTestCaseResultRepository;
        this.submissionRepository = submissionRepository;
        this.javaExecutionSandbox = javaExecutionSandbox;
        this.outputComparator = outputComparator;
        this.solutionHarness = solutionHarness;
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

        log.info("Starting test case evaluation for submission ID: {}, problem ID: {}", submissionId, problemId);

        List<TestCase> testCases = problemId != null
                ? testCaseRepository.findByProblemIdOrderByIdAsc(problemId)
                : List.of();

        log.info("Retrieved {} test cases for problem ID: {}", testCases.size(), problemId);

        // Fallback for problems with no test cases configured: single standalone execution
        if (testCases.isEmpty()) {
            return evaluateWithoutTestCases(submission);
        }

        String preparedCode = solutionHarness.prepareSourceCode(problem, submission.getSourceCode());

        try (CompiledExecutionSession session = javaExecutionSandbox.createSession(submissionId, preparedCode)) {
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
            SubmissionStatus overallStatus = SubmissionStatus.ACCEPTED;

            List<SubmissionTestCaseResult> resultsToSave = new ArrayList<>();
            List<SubmissionTestCaseResultResponse> responseResults = new ArrayList<>();

            for (TestCase testCase : testCases) {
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
                        log.debug("Submission ID: {} - TestCase ID: {} (hidden={}) -> PASSED",
                                submissionId, testCase.getId(), testCase.isHidden());
                    } else {
                        testStatus = TestCaseResultStatus.WRONG_ANSWER;
                        overallStatus = SubmissionStatus.WRONG_ANSWER;
                        log.debug("Submission ID: {} - TestCase ID: {} (hidden={}) -> WRONG_ANSWER",
                                submissionId, testCase.getId(), testCase.isHidden());
                    }
                } else if (execResult.getStatus() == ExecutionStatus.TIME_LIMIT_EXCEEDED) {
                    testStatus = TestCaseResultStatus.TIME_LIMIT_EXCEEDED;
                    overallStatus = SubmissionStatus.TIME_LIMIT_EXCEEDED;
                    log.info("Submission ID: {} - TestCase ID: {} -> TIME_LIMIT_EXCEEDED", submissionId, testCase.getId());
                } else if (execResult.getStatus() == ExecutionStatus.RUNTIME_ERROR) {
                    testStatus = TestCaseResultStatus.RUNTIME_ERROR;
                    overallStatus = SubmissionStatus.RUNTIME_ERROR;
                    log.info("Submission ID: {} - TestCase ID: {} -> RUNTIME_ERROR", submissionId, testCase.getId());
                } else if (execResult.getStatus() == ExecutionStatus.COMPILE_ERROR) {
                    testStatus = TestCaseResultStatus.COMPILE_ERROR;
                    overallStatus = SubmissionStatus.COMPILE_ERROR;
                } else {
                    testStatus = TestCaseResultStatus.ERROR;
                    overallStatus = SubmissionStatus.ERROR;
                    log.error("Submission ID: {} - TestCase ID: {} -> ERROR: {}", submissionId, testCase.getId(), execResult.getErrorMessage());
                }

                // Record result without ever storing hidden expected output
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
                responseResults.add(SubmissionTestCaseResultResponse.fromEntity(resultEntity));

                // Early termination on first test failure (Wrong Answer, Runtime Error, Timeout, etc.)
                if (testStatus != TestCaseResultStatus.PASSED) {
                    log.info("Early terminating test evaluation for submission ID: {} after failure on test case ID: {}",
                            submissionId, testCase.getId());
                    break;
                }
            }

            // Persist test case results in PostgreSQL
            submissionTestCaseResultRepository.saveAll(resultsToSave);

            // Update overall submission record
            submission.setStatus(overallStatus);
            submission.setExecutionTimeMs(totalExecutionTimeMs);
            submission.setMemoryUsedKb(maxMemoryUsedKb > 0 ? maxMemoryUsedKb : null);
            Submission updatedSubmission = submissionRepository.save(submission);

            log.info("Completed test evaluation for submission ID: {}. Final status: {}, Passed: {}/{}, Time: {}ms, Memory: {}kb",
                    submissionId, overallStatus, passedTests, testCases.size(), totalExecutionTimeMs, maxMemoryUsedKb);

            return SubmissionResponse.fromEntity(updatedSubmission, passedTests, testCases.size(), responseResults);
        }
    }

    private SubmissionResponse evaluateWithoutTestCases(Submission submission) {
        ExecutionResult result = javaExecutionSandbox.execute(submission.getId(), submission.getSourceCode());
        submission.setStatus(result.getStatus().toSubmissionStatus());
        submission.setExecutionTimeMs(result.getExecutionTimeMs());
        submission.setMemoryUsedKb(result.getMemoryUsedKb());
        Submission updated = submissionRepository.save(submission);
        return SubmissionResponse.fromEntity(updated, 0, 0, List.of());
    }
}
