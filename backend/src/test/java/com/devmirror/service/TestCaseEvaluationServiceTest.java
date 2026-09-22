package com.devmirror.service;

import com.devmirror.dto.SubmissionResponse;
import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.TestCase;
import com.devmirror.entity.TestCaseResultStatus;
import com.devmirror.entity.User;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.SolutionHarness;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.SubmissionTestCaseResultRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.service.impl.TestCaseEvaluationServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TestCaseEvaluationServiceTest {

    @Mock
    private TestCaseRepository testCaseRepository;

    @Mock
    private SubmissionTestCaseResultRepository submissionTestCaseResultRepository;

    @Mock
    private SubmissionRepository submissionRepository;

    @Mock
    private JavaExecutionSandbox javaExecutionSandbox;

    @Mock
    private CompiledExecutionSession session;

    private OutputComparator outputComparator;
    private SolutionHarness solutionHarness;
    private TestCaseEvaluationService evaluationService;

    private Problem testProblem;
    private User testUser;
    private Submission testSubmission;
    private TestCase testCase1;
    private TestCase testCase2;

    @BeforeEach
    void setUp() {
        outputComparator = new OutputComparator();
        solutionHarness = new SolutionHarness();
        evaluationService = new TestCaseEvaluationServiceImpl(
                testCaseRepository,
                submissionTestCaseResultRepository,
                submissionRepository,
                javaExecutionSandbox,
                outputComparator,
                solutionHarness
        );

        testProblem = new Problem("Two Sum", "Desc", Difficulty.EASY, Category.ARRAY, "Java", "starter", "constraints");
        testProblem.setId(1L);

        testUser = new User("Dev", "dev@example.com", "pass");
        testUser.setId(10L);

        testSubmission = new Submission(testUser, testProblem, "JAVA", "class Solution {}");
        testSubmission.setId(100L);

        testCase1 = new TestCase(testProblem, "2 7 11 15\n9", "0 1", false);
        testCase1.setId(101L);

        testCase2 = new TestCase(testProblem, "3 2 4\n6", "1 2", true);
        testCase2.setId(102L);
    }

    @Test
    @DisplayName("All tests pass: returns ACCEPTED and records PASSED for all test cases")
    void evaluate_allTestsPass_returnsAccepted() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec1 = new ExecutionResult(ExecutionStatus.ACCEPTED, 100L, 30000L, 1, 1, null, "0 1\n", null);
        ExecutionResult exec2 = new ExecutionResult(ExecutionStatus.ACCEPTED, 120L, 32000L, 1, 1, null, "1 2", null);

        when(session.executeTestCase(testCase1.getInput())).thenReturn(exec1);
        when(session.executeTestCase(testCase2.getInput())).thenReturn(exec2);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(response.getPassedTests()).isEqualTo(2);
        assertThat(response.getTotalTests()).isEqualTo(2);
        assertThat(response.getExecutionTimeMs()).isEqualTo(220L);
        assertThat(response.getTestResults()).hasSize(2);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(response.getTestResults().get(1).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        // Hidden test case expected output must not be exposed
        assertThat(response.getTestResults().get(1).isHidden()).isTrue();
        assertThat(response.getTestResults().get(1).getActualOutput()).isNull();

        verify(submissionTestCaseResultRepository).saveAll(anyList());
        verify(session).close();
    }

    @Test
    @DisplayName("Wrong answer: returns WRONG_ANSWER and early terminates remaining tests")
    void evaluate_wrongAnswer_returnsWrongAnswerWithEarlyTermination() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        // Test 1 outputs wrong result "0 2" instead of "0 1"
        ExecutionResult exec1 = new ExecutionResult(ExecutionStatus.ACCEPTED, 80L, 25000L, 0, 1, null, "0 2", null);
        when(session.executeTestCase(testCase1.getInput())).thenReturn(exec1);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getPassedTests()).isEqualTo(0);
        assertThat(response.getTotalTests()).isEqualTo(2);
        assertThat(response.getTestResults()).hasSize(1); // Only 1 test executed before early termination
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);

        // Second test case must NOT have been executed due to early termination
        verify(session, never()).executeTestCase(testCase2.getInput());
    }

    @Test
    @DisplayName("Compile error: returns COMPILE_ERROR immediately without running any test cases")
    void evaluate_compileError_returnsCompileErrorImmediately() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileErr = new ExecutionResult();
        compileErr.setStatus(ExecutionStatus.COMPILE_ERROR);
        compileErr.setCompilerOutput("cannot find symbol");
        when(session.compile()).thenReturn(compileErr);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.COMPILE_ERROR);
        assertThat(response.getPassedTests()).isEqualTo(0);
        assertThat(response.getTotalTests()).isEqualTo(2);
        assertThat(response.getTestResults()).isEmpty();

        verify(session, never()).executeTestCase(anyString());
        verify(submissionTestCaseResultRepository, never()).saveAll(anyList());
    }

    @Test
    @DisplayName("Runtime error: returns RUNTIME_ERROR on exception and stops evaluation")
    void evaluate_runtimeError_returnsRuntimeError() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult runtimeErr = new ExecutionResult();
        runtimeErr.setStatus(ExecutionStatus.RUNTIME_ERROR);
        runtimeErr.setErrorMessage("java.lang.ArrayIndexOutOfBoundsException");
        runtimeErr.setExecutionTimeMs(50L);
        when(session.executeTestCase(testCase1.getInput())).thenReturn(runtimeErr);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.RUNTIME_ERROR);
        assertThat(response.getPassedTests()).isEqualTo(0);
        assertThat(response.getTestResults()).hasSize(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.RUNTIME_ERROR);

        verify(session, never()).executeTestCase(testCase2.getInput());
    }

    @Test
    @DisplayName("Timeout: returns TIME_LIMIT_EXCEEDED when execution exceeds timeout limit")
    void evaluate_timeout_returnsTimeLimitExceeded() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult timeoutRes = new ExecutionResult();
        timeoutRes.setStatus(ExecutionStatus.TIME_LIMIT_EXCEEDED);
        timeoutRes.setExecutionTimeMs(10000L);
        timeoutRes.setErrorMessage("Time Limit Exceeded");
        when(session.executeTestCase(testCase1.getInput())).thenReturn(timeoutRes);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.TIME_LIMIT_EXCEEDED);
        assertThat(response.getExecutionTimeMs()).isEqualTo(10000L);
        assertThat(response.getTestResults()).hasSize(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.TIME_LIMIT_EXCEEDED);

        verify(session, never()).executeTestCase(testCase2.getInput());
    }

    @Test
    @DisplayName("Infrastructure error: returns ERROR and logs diagnostic details")
    void evaluate_executionError_returnsError() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult infraErr = new ExecutionResult();
        infraErr.setStatus(ExecutionStatus.ERROR);
        infraErr.setErrorMessage("Docker daemon unavailable");
        when(session.compile()).thenReturn(infraErr);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.ERROR);
        verify(session, never()).executeTestCase(anyString());
    }
}
