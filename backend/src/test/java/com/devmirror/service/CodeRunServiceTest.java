package com.devmirror.service;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.dto.CodeRunRequest;
import com.devmirror.dto.CodeRunResponse;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.TestCase;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionService;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.execution.SolutionHarness;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.service.impl.CodeRunServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CodeRunServiceTest {

    @Mock
    private ProblemRepository problemRepository;

    @Mock
    private TestCaseRepository testCaseRepository;

    @Mock
    private ExecutionService executionService;

    @Mock
    private JavaExecutionSandbox javaExecutionSandbox;

    @Mock
    private SolutionHarness solutionHarness;

    private OutputComparator outputComparator;
    private ExecutionProperties properties;
    private CodeRunServiceImpl codeRunService;

    private Problem testProblem;

    @BeforeEach
    void setUp() {
        outputComparator = new OutputComparator();
        properties = new ExecutionProperties();
        codeRunService = new CodeRunServiceImpl(
                problemRepository,
                testCaseRepository,
                outputComparator,
                executionService,
                javaExecutionSandbox,
                solutionHarness,
                properties,
                null
        );

        testProblem = new Problem();
        testProblem.setId(10L);
        testProblem.setTitle("Sample Problem");
        testProblem.setDescription("Description");
        testProblem.setDifficulty(Difficulty.EASY);

        when(problemRepository.findById(10L)).thenReturn(Optional.of(testProblem));
        when(executionService.isLanguageSupported("PYTHON")).thenReturn(true);
        when(solutionHarness.prepareSourceCode(any(), anyString(), anyString())).thenAnswer(inv -> inv.getArgument(2));
    }

    @Test
    @DisplayName("1. actual 0, expected 0 -> ACCEPTED")
    void testRunCode_Actual0_Expected0_ReturnsAccepted() {
        TestCase tc = new TestCase(testProblem, "5 5", "0", false);
        tc.setId(101L);
        when(testCaseRepository.findById(101L)).thenReturn(Optional.of(tc));

        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.ACCEPTED);
        execResult.setRuntimeOutput("0");
        execResult.setExecutionTimeMs(120L);
        execResult.setMemoryUsedKb(24000L);
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "return 0", "5 5", 101L, "0");
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("ACCEPTED");
        assertThat(response.getVerdict()).isEqualTo("ACCEPTED");
        assertThat(response.getExecutionStatus()).isEqualTo("SUCCEEDED");
        assertThat(response.getActualOutput()).isEqualTo("0");
        assertThat(response.getExpectedOutput()).isEqualTo("0");
    }

    @Test
    @DisplayName("2. actual -1, expected 0 -> WRONG_ANSWER")
    void testRunCode_ActualMinus1_Expected0_ReturnsWrongAnswer() {
        TestCase tc = new TestCase(testProblem, "5 5", "0", false);
        tc.setId(102L);
        when(testCaseRepository.findById(102L)).thenReturn(Optional.of(tc));

        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.ACCEPTED);
        execResult.setRuntimeOutput("-1");
        execResult.setExecutionTimeMs(260L);
        execResult.setMemoryUsedKb(35316L);
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "return -1", "5 5", 102L, "0");
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("WRONG_ANSWER");
        assertThat(response.getVerdict()).isEqualTo("WRONG_ANSWER");
        assertThat(response.getExecutionStatus()).isEqualTo("SUCCEEDED");
        assertThat(response.getActualOutput()).isEqualTo("-1");
        assertThat(response.getExpectedOutput()).isEqualTo("0");
        assertThat(response.getExecutionTimeMs()).isEqualTo(260L);
        assertThat(response.getMemoryUsedKb()).isEqualTo(35316L);
    }

    @Test
    @DisplayName("3. actual 3, expected 3 -> ACCEPTED")
    void testRunCode_Actual3_Expected3_ReturnsAccepted() {
        TestCase tc = new TestCase(testProblem, "pwwkew", "3", false);
        tc.setId(103L);
        when(testCaseRepository.findById(103L)).thenReturn(Optional.of(tc));

        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.ACCEPTED);
        execResult.setRuntimeOutput("3");
        execResult.setExecutionTimeMs(85L);
        execResult.setMemoryUsedKb(12000L);
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "return 3", "pwwkew", 103L, "3");
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("ACCEPTED");
        assertThat(response.getVerdict()).isEqualTo("ACCEPTED");
        assertThat(response.getExecutionStatus()).isEqualTo("SUCCEEDED");
        assertThat(response.getActualOutput()).isEqualTo("3");
        assertThat(response.getExpectedOutput()).isEqualTo("3");
    }

    @Test
    @DisplayName("4. actual true, expected false -> WRONG_ANSWER")
    void testRunCode_ActualTrue_ExpectedFalse_ReturnsWrongAnswer() {
        TestCase tc = new TestCase(testProblem, "(]", "false", false);
        tc.setId(104L);
        when(testCaseRepository.findById(104L)).thenReturn(Optional.of(tc));

        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.ACCEPTED);
        execResult.setRuntimeOutput("true");
        execResult.setExecutionTimeMs(90L);
        execResult.setMemoryUsedKb(14000L);
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "return True", "(]", 104L, "false");
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("WRONG_ANSWER");
        assertThat(response.getVerdict()).isEqualTo("WRONG_ANSWER");
        assertThat(response.getExecutionStatus()).isEqualTo("SUCCEEDED");
        assertThat(response.getActualOutput()).isEqualTo("true");
        assertThat(response.getExpectedOutput()).isEqualTo("false");
    }

    @Test
    @DisplayName("5. runtime error -> RUNTIME_ERROR")
    void testRunCode_RuntimeError_ReturnsRuntimeError() {
        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.RUNTIME_ERROR);
        execResult.setErrorMessage("ZeroDivisionError: division by zero");
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "1 / 0", "5 5");
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("RUNTIME_ERROR");
        assertThat(response.getVerdict()).isEqualTo("RUNTIME_ERROR");
        assertThat(response.getExecutionStatus()).isEqualTo("RUNTIME_ERROR");
        assertThat(response.getErrorMessage()).contains("division by zero");
    }

    @Test
    @DisplayName("6. timeout -> TIME_LIMIT_EXCEEDED")
    void testRunCode_Timeout_ReturnsTimeLimitExceeded() {
        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.TIME_LIMIT_EXCEEDED);
        execResult.setErrorMessage("Execution exceeded time limit of 3000ms");
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "while True: pass", "5 5");
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("TIME_LIMIT_EXCEEDED");
        assertThat(response.getVerdict()).isEqualTo("TIME_LIMIT_EXCEEDED");
        assertThat(response.getExecutionStatus()).isEqualTo("TIME_LIMIT_EXCEEDED");
    }

    @Test
    @DisplayName("7. custom input with no expected output -> EXECUTED, not ACCEPTED")
    void testRunCode_CustomInputNoExpectedOutput_ReturnsExecuted() {
        // No testcase matches this custom input
        when(testCaseRepository.findByProblemIdAndHiddenFalseOrderByIdAsc(10L)).thenReturn(List.of());

        ExecutionResult execResult = new ExecutionResult();
        execResult.setStatus(ExecutionStatus.ACCEPTED);
        execResult.setRuntimeOutput("Hello Custom World");
        execResult.setExecutionTimeMs(55L);
        execResult.setMemoryUsedKb(11000L);
        when(javaExecutionSandbox.execute(isNull(), anyString(), anyString())).thenReturn(execResult);

        CodeRunRequest request = new CodeRunRequest(10L, "PYTHON", "print('Hello Custom World')", "999 888", null, null);
        CodeRunResponse response = codeRunService.runCode(request);

        assertThat(response.getStatus()).isEqualTo("EXECUTED");
        assertThat(response.getVerdict()).isEqualTo("EXECUTED");
        assertThat(response.getExecutionStatus()).isEqualTo("SUCCEEDED");
        assertThat(response.getActualOutput()).isEqualTo("Hello Custom World");
        assertThat(response.getExpectedOutput()).isNull();
        assertThat(response.getStatus()).isNotEqualTo("ACCEPTED");
        assertThat(response.getVerdict()).isNotEqualTo("ACCEPTED");
    }
}
