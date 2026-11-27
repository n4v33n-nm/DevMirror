package com.devmirror.execution;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.execution.impl.DockerJavaExecutionSandbox;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Manual test verification runner specifically matching the prompt requirements.
 */
class ManualExecutionVerificationTest {

    @Test
    @DisplayName("Manual Test 1: System.out.println('DevMirror execution successful') -> ACCEPTED")
    void manualTest1_normalExecution() {
        ExecutionProperties properties = new ExecutionProperties();
        properties.setTimeoutMs(10000L);
        DockerJavaExecutionSandbox sandbox = new DockerJavaExecutionSandbox(properties);
        org.junit.jupiter.api.Assumptions.assumeTrue(sandbox.isAvailable(), "Docker daemon not available");

        String code = """
                public class Main {
                    public static void main(String[] args) {
                        System.out.println("DevMirror execution successful");
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(9991L, code);

        System.out.println("=== MANUAL TEST 1 RESULT ===");
        System.out.println("Status: " + result.getStatus());
        System.out.println("ExecutionTimeMs: " + result.getExecutionTimeMs());
        System.out.println("MemoryUsedKb: " + result.getMemoryUsedKb());
        System.out.println("RuntimeOutput: " + result.getRuntimeOutput());
        System.out.println("CompilerOutput: " + result.getCompilerOutput());
        System.out.println("ErrorMessage: " + result.getErrorMessage());
        System.out.println("============================");

        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("DevMirror execution successful");
    }

    @Test
    @DisplayName("Manual Test 2: while (true) {} -> TIME_LIMIT_EXCEEDED")
    void manualTest2_infiniteLoop() {
        ExecutionProperties properties = new ExecutionProperties();
        properties.setTimeoutMs(3000L); // 3 seconds timeout for fast verification
        DockerJavaExecutionSandbox sandbox = new DockerJavaExecutionSandbox(properties);
        org.junit.jupiter.api.Assumptions.assumeTrue(sandbox.isAvailable(), "Docker daemon not available");

        String code = """
                public class Main {
                    public static void main(String[] args) {
                        while (true) {}
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(9992L, code);

        System.out.println("=== MANUAL TEST 2 RESULT ===");
        System.out.println("Status: " + result.getStatus());
        System.out.println("ExecutionTimeMs: " + result.getExecutionTimeMs());
        System.out.println("MemoryUsedKb: " + result.getMemoryUsedKb());
        System.out.println("RuntimeOutput: " + result.getRuntimeOutput());
        System.out.println("CompilerOutput: " + result.getCompilerOutput());
        System.out.println("ErrorMessage: " + result.getErrorMessage());
        System.out.println("============================");

        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.TIME_LIMIT_EXCEEDED);
    }
}
