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
        assertThat(response.getTestResults().get(0).getTestCaseNumber()).isEqualTo(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(response.getTestResults().get(0).getExpectedOutput()).isEqualTo("0 1");
        assertThat(response.getTestResults().get(0).getActualOutput()).isEqualTo("0 1\n");
        assertThat(response.getTestResults().get(0).isHidden()).isFalse();

        // Hidden test case expected output must not be exposed, but actual output and safe info are returned
        assertThat(response.getTestResults().get(1).getTestCaseNumber()).isEqualTo(2);
        assertThat(response.getTestResults().get(1).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(response.getTestResults().get(1).isHidden()).isTrue();
        assertThat(response.getTestResults().get(1).getExpectedOutput()).isNull();
        assertThat(response.getTestResults().get(1).getInput()).isEqualTo("...");
        assertThat(response.getTestResults().get(1).getActualOutput()).isEqualTo("1 2");

        verify(submissionTestCaseResultRepository).saveAll(anyList());
        verify(session).close();
    }

    @Test
    @DisplayName("Wrong answer: returns WRONG_ANSWER and evaluates all remaining test cases")
    void evaluate_wrongAnswer_returnsWrongAnswerEvaluatingAllCases() {
        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        // Test 1 outputs wrong result "0 2" instead of "0 1"
        ExecutionResult exec1 = new ExecutionResult(ExecutionStatus.ACCEPTED, 80L, 25000L, 0, 1, null, "0 2", null);
        ExecutionResult exec2 = new ExecutionResult(ExecutionStatus.ACCEPTED, 90L, 26000L, 1, 1, null, "1 2", null);
        when(session.executeTestCase(testCase1.getInput())).thenReturn(exec1);
        when(session.executeTestCase(testCase2.getInput())).thenReturn(exec2);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getPassedTests()).isEqualTo(1);
        assertThat(response.getTotalTests()).isEqualTo(2);
        assertThat(response.getTestResults()).hasSize(2);
        assertThat(response.getTestResults().get(0).getTestCaseNumber()).isEqualTo(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(1).getTestCaseNumber()).isEqualTo(2);
        assertThat(response.getTestResults().get(1).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);

        verify(session).executeTestCase(testCase2.getInput());
    }

    @Test
    @DisplayName("Multiple testcases with mixed results: Case 1 Pass, Case 2 Fail, Case 3 Pass -> Overall WRONG_ANSWER")
    void evaluate_multipleTestCases_mixedResults_returnsWrongAnswer() {
        TestCase testCase3 = new TestCase(testProblem, "1 2\n3", "0 1", false);
        testCase3.setId(103L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(testCase1, testCase2, testCase3));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec1 = new ExecutionResult(ExecutionStatus.ACCEPTED, 50L, 20000L, 1, 1, null, "0 1", null);
        ExecutionResult exec2 = new ExecutionResult(ExecutionStatus.ACCEPTED, 60L, 21000L, 0, 1, null, "wrong", null);
        ExecutionResult exec3 = new ExecutionResult(ExecutionStatus.ACCEPTED, 55L, 20500L, 1, 1, null, "0 1", null);

        when(session.executeTestCase(testCase1.getInput())).thenReturn(exec1);
        when(session.executeTestCase(testCase2.getInput())).thenReturn(exec2);
        when(session.executeTestCase(testCase3.getInput())).thenReturn(exec3);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getPassedTests()).isEqualTo(2);
        assertThat(response.getTotalTests()).isEqualTo(3);
        assertThat(response.getTestResults()).hasSize(3);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(response.getTestResults().get(1).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(2).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
    }

    @Test
    @DisplayName("Correct function return: actual output matches expected -> Accepted")
    void evaluate_correctFunctionReturn_returnsAccepted() {
        TestCase vpCase = new TestCase(testProblem, "\"()\"", "True", false);
        vpCase.setId(201L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(vpCase));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec = new ExecutionResult(ExecutionStatus.ACCEPTED, 40L, 18000L, 1, 1, null, "True\n", null);
        when(session.executeTestCase(vpCase.getInput())).thenReturn(exec);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(response.getPassedTests()).isEqualTo(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
    }

    @Test
    @DisplayName("Wrong function return: actual output does not match expected -> Wrong Answer")
    void evaluate_wrongFunctionReturn_returnsWrongAnswer() {
        TestCase vpCase = new TestCase(testProblem, "\"()\"", "True", false);
        vpCase.setId(201L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(vpCase));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec = new ExecutionResult(ExecutionStatus.ACCEPTED, 40L, 18000L, 0, 1, null, "False\n", null);
        when(session.executeTestCase(vpCase.getInput())).thenReturn(exec);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getPassedTests()).isEqualTo(0);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(0).getActualOutput()).isEqualTo("False\n");
        assertThat(response.getTestResults().get(0).getExpectedOutput()).isEqualTo("True");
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

    @Test
    @DisplayName("Test 1: Expected 3, Actual 3 -> ACCEPTED")
    void test1_expected3_actual3_returnsAccepted() {
        TestCase tc = new TestCase(testProblem, "pwwkew", "3", false);
        tc.setId(301L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(tc));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec = new ExecutionResult(ExecutionStatus.ACCEPTED, 50L, 8808L, 1, 1, null, "3\n", null);
        when(session.executeTestCase(tc.getInput())).thenReturn(exec);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(response.getTestResults().get(0).getActualOutput()).isEqualTo("3\n");
        assertThat(response.getTestResults().get(0).getExpectedOutput()).isEqualTo("3");
    }

    @Test
    @DisplayName("Test 2: Expected 3, Actual 0 -> WRONG_ANSWER")
    void test2_expected3_actual0_returnsWrongAnswer() {
        TestCase tc = new TestCase(testProblem, "pwwkew", "3", false);
        tc.setId(302L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(tc));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec = new ExecutionResult(ExecutionStatus.ACCEPTED, 50L, 8808L, 0, 1, null, "0\n", null);
        when(session.executeTestCase(tc.getInput())).thenReturn(exec);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(0).getActualOutput()).isEqualTo("0\n");
        assertThat(response.getTestResults().get(0).getExpectedOutput()).isEqualTo("3");
        assertThat(response.getTestCases()).isNotNull();
        assertThat(response.getTestCases().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestCases().get(0).getActualOutput()).isEqualTo("0\n");
        assertThat(response.getTestCases().get(0).getExpectedOutput()).isEqualTo("3");
    }

    @Test
    @DisplayName("Test 4: Function prints true but returns false, Expected true -> WRONG_ANSWER")
    void test4_functionPrintsTrueReturnsFalse_expectedTrue_returnsWrongAnswer() {
        TestCase tc = new TestCase(testProblem, "\"()\"", "True", false);
        tc.setId(304L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(tc));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        // When user code prints True but returns False, the harness isolates stdout so the judged output is False
        ExecutionResult exec = new ExecutionResult(ExecutionStatus.ACCEPTED, 40L, 18000L, 0, 1, null, "False\n", null);
        when(session.executeTestCase(tc.getInput())).thenReturn(exec);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(0).getActualOutput()).isEqualTo("False\n");
        assertThat(response.getTestResults().get(0).getExpectedOutput()).isEqualTo("True");
    }

    @Test
    @DisplayName("Test 7: Hidden testcase wrong -> overall WRONG_ANSWER, expected hidden output must not appear in API response")
    void test7_hiddenTestCaseWrong_overallWrongAnswer_expectedHiddenOutputNotExposed() {
        TestCase publicCase = new TestCase(testProblem, "abcabcbb", "3", false);
        publicCase.setId(3071L);

        TestCase hiddenCase = new TestCase(testProblem, "pwwkew", "3", true);
        hiddenCase.setId(3072L);

        when(testCaseRepository.findByProblemIdOrderByIdAsc(1L)).thenReturn(List.of(publicCase, hiddenCase));
        when(javaExecutionSandbox.createSession(eq(100L), anyString())).thenReturn(session);

        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        ExecutionResult exec1 = new ExecutionResult(ExecutionStatus.ACCEPTED, 45L, 8800L, 1, 1, null, "3\n", null);
        ExecutionResult exec2 = new ExecutionResult(ExecutionStatus.ACCEPTED, 50L, 8808L, 0, 1, null, "0\n", null);
        when(session.executeTestCase(publicCase.getInput())).thenReturn(exec1);
        when(session.executeTestCase(hiddenCase.getInput())).thenReturn(exec2);
        when(submissionRepository.save(any(Submission.class))).thenAnswer(invocation -> invocation.getArgument(0));

        SubmissionResponse response = evaluationService.evaluate(testSubmission);

        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getPassedTests()).isEqualTo(1);
        assertThat(response.getTotalTests()).isEqualTo(2);
        assertThat(response.getTestResults()).hasSize(2);

        // Case 1 (public) passed
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(response.getTestResults().get(0).getExpectedOutput()).isEqualTo("3");
        assertThat(response.getTestResults().get(0).isHidden()).isFalse();

        // Case 2 (hidden) failed with WRONG_ANSWER, but expectedOutput is null and input is masked
        assertThat(response.getTestResults().get(1).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(1).getActualOutput()).isEqualTo("0\n");
        assertThat(response.getTestResults().get(1).getExpectedOutput()).isNull();
        assertThat(response.getTestResults().get(1).getInput()).isEqualTo("...");
        assertThat(response.getTestResults().get(1).isHidden()).isTrue();
    }
}
