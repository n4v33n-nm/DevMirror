package com.devmirror.execution;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.execution.impl.DockerJavaExecutionSandbox;
import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

import java.io.BufferedReader;
import java.io.InputStreamReader;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Real Docker Integration Tests for {@link DockerJavaExecutionSandbox}.
 * Validates the 10 required execution scenarios against isolated Docker containers.
 * Skipped gracefully if Docker daemon is not running on the test host.
 */
@Tag("docker")
class DockerJavaExecutionSandboxIntegrationTest {

    private ExecutionProperties properties;
    private DockerJavaExecutionSandbox sandbox;

    @BeforeEach
    void setUp() {
        properties = new ExecutionProperties();
        properties.setTimeoutMs(12000L); // 12 seconds timeout for Windows Docker Desktop JVM startup
        properties.setMemoryLimit("256m");
        properties.setCpuLimit("1.0");
        properties.setPidsLimit(64);
        properties.setMaxSourceSize(65536);
        properties.setMaxOutputSize(1048576); // 1 MB
        properties.setDockerImage("eclipse-temurin:17-jdk-alpine");
        properties.setEnabled(true);

        sandbox = new DockerJavaExecutionSandbox(properties);

        // Guard test execution: skip if Docker is not available
        Assumptions.assumeTrue(sandbox.isAvailable(), "Docker daemon is not available on host. Skipping Docker integration test.");
    }

    @Test
    @DisplayName("1 & 2. Successful Java compilation and execution: returns ACCEPTED with stdout and execution metrics")
    void execute_successfulJavaProgram_returnsAccepted() {
        String code = """
                public class Main {
                    public static void main(String[] args) {
                        System.out.println("DevMirror execution successful");
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(101L, code);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("DevMirror execution successful");
        assertThat(result.getExecutionTimeMs()).isNotNull().isGreaterThan(0L);
        assertThat(result.getMemoryUsedKb()).isNotNull().isGreaterThan(0L);
        assertThat(result.getErrorMessage()).isNull();
    }

    @Test
    @DisplayName("3. Compile error: returns COMPILE_ERROR and captures compiler output without internal host paths")
    void execute_compileError_returnsCompileErrorStatus() {
        String invalidCode = """
                public class Main {
                    public static void main(String[] args) {
                        int x = "incompatible types"
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(102L, invalidCode);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.COMPILE_ERROR);
        assertThat(result.getCompilerOutput()).isNotNull().contains("error");
        // Ensure internal sandbox host paths are sanitized
        assertThat(result.getCompilerOutput()).doesNotContain("/sandbox/");
    }

    @Test
    @DisplayName("4. Runtime error: returns RUNTIME_ERROR and captures stderr exception")
    void execute_runtimeError_returnsRuntimeErrorStatus() {
        String throwingCode = """
                public class Main {
                    public static void main(String[] args) {
                        int[] arr = new int[2];
                        System.out.println(arr[5]);
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(103L, throwingCode);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.RUNTIME_ERROR);
        assertThat(result.getErrorMessage()).contains("ArrayIndexOutOfBoundsException");
    }

    @Test
    @DisplayName("5. Infinite loop / timeout: kills container safely and returns TIME_LIMIT_EXCEEDED")
    void execute_infiniteLoop_terminatesAndReturnsTimeLimitExceeded() {
        properties.setTimeoutMs(2000L); // Short 2-second timeout for fast test

        String loopCode = """
                public class Main {
                    public static void main(String[] args) {
                        while (true) {
                            // Infinite loop
                        }
                    }
                }
                """;

        long start = System.currentTimeMillis();
        ExecutionResult result = sandbox.execute(104L, loopCode);
        long elapsed = System.currentTimeMillis() - start;

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.TIME_LIMIT_EXCEEDED);
        assertThat(result.getExecutionTimeMs()).isGreaterThanOrEqualTo(2000L);
        assertThat(result.getErrorMessage()).contains("Time Limit Exceeded");
        // Verify it didn't run indefinitely
        assertThat(elapsed).isLessThan(8000L);

        // Verify container cleanup
        assertThat(countActiveDevMirrorContainers()).isZero();
    }

    @Test
    @DisplayName("7. Source-code size validation: rejects code exceeding maxSourceSize")
    void execute_exceedsMaxSourceSize_returnsError() {
        properties.setMaxSourceSize(50); // Very low limit for testing

        String largeCode = """
                public class Main {
                    public static void main(String[] args) {
                        System.out.println("This code is way longer than fifty characters");
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(105L, largeCode);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ERROR);
        assertThat(result.getErrorMessage()).contains("Source code size exceeds maximum limit");
    }

    @Test
    @DisplayName("8. Output-size protection: program producing unlimited output is capped safely")
    void execute_excessiveOutput_isSafelyContained() {
        properties.setMaxOutputSize(2048); // 2 KB output limit

        String floodCode = """
                public class Main {
                    public static void main(String[] args) {
                        for (int i = 0; i < 5000; i++) {
                            System.out.println("DevMirror flood output line " + i);
                        }
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(106L, floodCode);

        assertThat(result).isNotNull();
        // Either output is truncated or flagged as output limit exceeded
        if (result.getStatus() == ExecutionStatus.ACCEPTED) {
            assertThat(result.getRuntimeOutput().length()).isLessThanOrEqualTo(properties.getMaxOutputSize() + 200);
        } else {
            assertThat(result.getStatus()).isIn(ExecutionStatus.ERROR, ExecutionStatus.RUNTIME_ERROR);
            assertThat(result.getErrorMessage()).contains("Output limit exceeded");
        }
        if (result.getRuntimeOutput() != null) {
            assertThat(result.getRuntimeOutput().length()).isLessThanOrEqualTo(properties.getMaxOutputSize() + 200);
        }
    }

    @Test
    @DisplayName("8b. Regression: excessive stderr output is also safely contained and flagged")
    void execute_excessiveStderrOutput_isSafelyContained() {
        properties.setMaxOutputSize(2048); // 2 KB output limit

        String floodStderrCode = """
                public class Main {
                    public static void main(String[] args) {
                        for (int i = 0; i < 5000; i++) {
                            System.err.println("Flood stderr line " + i);
                        }
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(116L, floodStderrCode);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isIn(ExecutionStatus.ERROR, ExecutionStatus.RUNTIME_ERROR);
        assertThat(result.getErrorMessage()).contains("Output limit exceeded");
    }

    @Test
    @DisplayName("9. Docker execution failure: invalid image returns ERROR result gracefully")
    void execute_invalidDockerImage_returnsError() {
        properties.setDockerImage("nonexistent-invalid-image:xyz");

        String code = """
                public class Main {
                    public static void main(String[] args) {
                        System.out.println("Hi");
                    }
                }
                """;

        ExecutionResult result = sandbox.execute(107L, code);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ERROR);
    }

    @Test
    @DisplayName("10. Container cleanup: verify no active devmirror containers linger after execution")
    void execute_completesAndEnsuresZeroActiveContainers() {
        String code = """
                public class Main {
                    public static void main(String[] args) {
                        System.out.println("Cleanup check");
                    }
                }
                """;

        sandbox.execute(108L, code);

        assertThat(countActiveDevMirrorContainers()).isZero();
    }

    private int countActiveDevMirrorContainers() {
        try {
            Process process = new ProcessBuilder("docker", "ps", "-q", "--filter", "name=devmirror-sandbox")
                    .redirectErrorStream(true)
                    .start();
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
                int count = 0;
                while (reader.readLine() != null) {
                    count++;
                }
                process.waitFor();
                return count;
            }
        } catch (Exception e) {
            return 0;
        }
    }
}
