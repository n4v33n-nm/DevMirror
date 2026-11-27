package com.devmirror.execution;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.execution.impl.ExecutionServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

/**
 * Unit test suite verifying the ExecutionService implementation.
 * Validates strict input boundaries, source code size constraints, and sandbox delegation without host execution.
 */
@ExtendWith(MockitoExtension.class)
class ExecutionServiceTest {

    @Mock
    private JavaExecutionSandbox javaExecutionSandbox;

    private ExecutionProperties properties;
    private ExecutionService executionService;

    @BeforeEach
    void setUp() {
        properties = new ExecutionProperties();
        properties.setMaxSourceSize(1000); // 1000 chars for testing
        executionService = new ExecutionServiceImpl(javaExecutionSandbox, properties);
    }

    @Test
    @DisplayName("ExecutionService bean creation: service is successfully instantiated")
    void executionServiceCreation_isNotNull() {
        assertThat(executionService).isNotNull();
    }

    @Test
    @DisplayName("execute(): Delegates valid execution request to JavaExecutionSandbox")
    void execute_validRequest_delegatesToSandbox() {
        String code = "class Solution { public int[] twoSum(int[] nums, int target) { return new int[]{0, 1}; } }";
        TestCasePayload testCase = new TestCasePayload("[2,7,11,15], 9", "[0,1]");
        ExecutionRequest request = new ExecutionRequest(42L, "JAVA", code, List.of(testCase));

        ExecutionResult expectedResult = new ExecutionResult(
                ExecutionStatus.ACCEPTED,
                110L,
                32500L,
                1,
                1,
                null,
                "DevMirror execution successful",
                null
        );

        when(javaExecutionSandbox.execute(eq(42L), eq(code))).thenReturn(expectedResult);

        ExecutionResult result = executionService.execute(request);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getStatus().toSubmissionStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(result.getExecutionTimeMs()).isEqualTo(110L);
        assertThat(result.getMemoryUsedKb()).isEqualTo(32500L);
        assertThat(result.getRuntimeOutput()).isEqualTo("DevMirror execution successful");

        verify(javaExecutionSandbox).execute(42L, code);
    }

    @Test
    @DisplayName("execute(): Returns ERROR result when source code exceeds maxSourceSize")
    void execute_exceedingMaxSourceSize_returnsError() {
        String largeCode = "a".repeat(1500); // Exceeds 1000 limit
        ExecutionRequest request = new ExecutionRequest(1L, "JAVA", largeCode);

        ExecutionResult result = executionService.execute(request);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ERROR);
        assertThat(result.getErrorMessage()).contains("Source code size exceeds maximum limit");
        verifyNoInteractions(javaExecutionSandbox);
    }

    @Test
    @DisplayName("execute(): Throws IllegalArgumentException when request is null")
    void execute_nullRequest_throwsException() {
        assertThatThrownBy(() -> executionService.execute(null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Execution request must not be null");
    }

    @Test
    @DisplayName("execute(): Throws IllegalArgumentException when source code is null")
    void execute_nullSourceCode_throwsException() {
        ExecutionRequest request = new ExecutionRequest(1L, "JAVA", null);

        assertThatThrownBy(() -> executionService.execute(request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Source code must not be null or blank");
    }

    @Test
    @DisplayName("execute(): Throws IllegalArgumentException when source code is blank")
    void execute_blankSourceCode_throwsException() {
        ExecutionRequest request = new ExecutionRequest(1L, "JAVA", "   \t\n  ");

        assertThatThrownBy(() -> executionService.execute(request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Source code must not be null or blank");
    }

    @Test
    @DisplayName("isLanguageSupported(): Returns true for supported languages (Java, Python, C++, C, JavaScript)")
    void isLanguageSupported_supportedLanguages_returnsTrue() {
        assertThat(executionService.isLanguageSupported("JAVA")).isTrue();
        assertThat(executionService.isLanguageSupported("Java")).isTrue();
        assertThat(executionService.isLanguageSupported("java")).isTrue();
        assertThat(executionService.isLanguageSupported("  JAVA  ")).isTrue();
        assertThat(executionService.isLanguageSupported("PYTHON")).isTrue();
        assertThat(executionService.isLanguageSupported("python")).isTrue();
        assertThat(executionService.isLanguageSupported("CPP")).isTrue();
        assertThat(executionService.isLanguageSupported("c++")).isTrue();
        assertThat(executionService.isLanguageSupported("C")).isTrue();
        assertThat(executionService.isLanguageSupported("JAVASCRIPT")).isTrue();
        assertThat(executionService.isLanguageSupported("javascript")).isTrue();
        assertThat(executionService.isLanguageSupported("js")).isTrue();
    }

    @Test
    @DisplayName("isLanguageSupported(): Returns false for unsupported or empty languages")
    void isLanguageSupported_unsupportedLanguages_returnsFalse() {
        assertThat(executionService.isLanguageSupported("RUST")).isFalse();
        assertThat(executionService.isLanguageSupported("RUBY")).isFalse();
        assertThat(executionService.isLanguageSupported("GO")).isFalse();
        assertThat(executionService.isLanguageSupported("")).isFalse();
        assertThat(executionService.isLanguageSupported("   ")).isFalse();
        assertThat(executionService.isLanguageSupported(null)).isFalse();
    }

    @Test
    @DisplayName("execute(): Throws IllegalArgumentException when language is unsupported")
    void execute_unsupportedLanguage_throwsException() {
        ExecutionRequest request = new ExecutionRequest(
                1L,
                "RUST",
                "fn main() {}"
        );

        assertThatThrownBy(() -> executionService.execute(request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Unsupported programming language: RUST");
    }

    @Test
    @DisplayName("execute(): Throws IllegalArgumentException when language is null")
    void execute_nullLanguage_throwsException() {
        ExecutionRequest request = new ExecutionRequest(
                1L,
                null,
                "class Solution {}"
        );

        assertThatThrownBy(() -> executionService.execute(request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Unsupported programming language: null");
    }

    @Test
    @DisplayName("ExecutionStatus: Status mappings to SubmissionStatus are correct")
    void executionStatus_mapsCorrectlyToSubmissionStatus() {
        assertThat(ExecutionStatus.PENDING.toSubmissionStatus()).isEqualTo(SubmissionStatus.PENDING);
        assertThat(ExecutionStatus.RUNNING.toSubmissionStatus()).isEqualTo(SubmissionStatus.PENDING);
        assertThat(ExecutionStatus.ACCEPTED.toSubmissionStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(ExecutionStatus.WRONG_ANSWER.toSubmissionStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(ExecutionStatus.COMPILE_ERROR.toSubmissionStatus()).isEqualTo(SubmissionStatus.COMPILE_ERROR);
        assertThat(ExecutionStatus.RUNTIME_ERROR.toSubmissionStatus()).isEqualTo(SubmissionStatus.RUNTIME_ERROR);
        assertThat(ExecutionStatus.TIME_LIMIT_EXCEEDED.toSubmissionStatus()).isEqualTo(SubmissionStatus.TIME_LIMIT_EXCEEDED);
        assertThat(ExecutionStatus.ERROR.toSubmissionStatus()).isEqualTo(SubmissionStatus.ERROR);
    }
}
