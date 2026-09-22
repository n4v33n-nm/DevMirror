package com.devmirror.execution.impl;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

/**
 * Isolated Docker-based sandbox implementation for Java compilation and execution.
 * Enforces strict non-root, network-isolated, CPU- and memory-constrained execution boundaries.
 */
@Component
public class DockerJavaExecutionSandbox implements JavaExecutionSandbox {

    private static final Logger log = LoggerFactory.getLogger(DockerJavaExecutionSandbox.class);

    private static final Pattern PUBLIC_CLASS_PATTERN = Pattern.compile("(?m)^\\s*public\\s+class\\s+([A-Za-z0-9_]+)");
    private static final Pattern ANY_CLASS_PATTERN = Pattern.compile("(?m)^\\s*class\\s+([A-Za-z0-9_]+)");
    private static final Pattern PACKAGE_PATTERN = Pattern.compile("(?m)^\\s*package\\s+[^;]+;\\s*");

    private static final Pattern ELAPSED_TIME_PATTERN = Pattern.compile("Elapsed \\(wall clock\\) time \\(h:mm:ss or m:ss\\): (?:(\\d+)h\\s*)?(?:(\\d+)m\\s*)?([0-9.]+)s");
    private static final Pattern MAX_RSS_PATTERN = Pattern.compile("Maximum resident set size \\(kbytes\\):\\s*(\\d+)");

    private final ExecutionProperties properties;

    public DockerJavaExecutionSandbox(ExecutionProperties properties) {
        this.properties = properties;
    }

    @Override
    public boolean isAvailable() {
        try {
            Process process = new ProcessBuilder("docker", "version")
                    .redirectErrorStream(true)
                    .start();
            boolean finished = process.waitFor(3, TimeUnit.SECONDS);
            if (!finished) {
                process.destroyForcibly();
                return false;
            }
            return process.exitValue() == 0;
        } catch (Exception e) {
            log.warn("Docker availability check failed: {}", e.getMessage());
            return false;
        }
    }

    @Override
    public ExecutionResult execute(Long submissionId, String sourceCode) {
        return execute(submissionId, sourceCode, null);
    }

    @Override
    public ExecutionResult execute(Long submissionId, String sourceCode, String stdin) {
        if (!properties.isEnabled()) {
            log.warn("Docker execution is disabled via configuration. Returning safe placeholder.");
            return ExecutionResult.pending();
        }

        if (sourceCode == null || sourceCode.isBlank()) {
            throw new IllegalArgumentException("Source code must not be null or blank");
        }

        if (sourceCode.length() > properties.getMaxSourceSize()) {
            ExecutionResult result = new ExecutionResult();
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Source code size exceeds maximum limit of " + properties.getMaxSourceSize() + " bytes");
            return result;
        }

        if (!isAvailable()) {
            log.error("Docker daemon is not reachable for executing submission {}", submissionId);
            ExecutionResult result = new ExecutionResult();
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Docker execution environment is not available on the server");
            return result;
        }

        String sourceFileName = extractSourceFileName(sourceCode);
        String runClassName = extractExecutionClassName(sourceCode);
        String sanitizedSource = sanitizeSourceCode(sourceCode);

        String containerName = "devmirror-sandbox-" + (submissionId != null ? submissionId : "0") + "-" + UUID.randomUUID().toString().substring(0, 8);
        Path tempDir = null;

        try {
            tempDir = Files.createTempDirectory("devmirror-exec-" + (submissionId != null ? submissionId : "0") + "-");

            // Write Java source file
            Path sourceFile = tempDir.resolve(sourceFileName + ".java");
            Files.writeString(sourceFile, sanitizedSource, StandardCharsets.UTF_8);

            // Write input.txt
            Path inputFile = tempDir.resolve("input.txt");
            Files.writeString(inputFile, stdin != null ? stdin : "", StandardCharsets.UTF_8);

            // Write run.sh runner script
            Path runnerScript = tempDir.resolve("run.sh");
            String scriptContent = buildRunnerScript(sourceFileName, runClassName);
            Files.writeString(runnerScript, scriptContent, StandardCharsets.UTF_8);

            // Execute in Docker
            return runDockerContainer(containerName, tempDir, "run.sh");

        } catch (Exception e) {
            log.error("Execution error for submission {}: {}", submissionId, e.getMessage(), e);
            ExecutionResult result = new ExecutionResult();
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Docker execution failure: " + e.getMessage());
            return result;
        } finally {
            cleanupContainer(containerName);
            deleteDirectoryQuietly(tempDir);
        }
    }

    @Override
    public CompiledExecutionSession createSession(Long submissionId, String sourceCode) {
        return new DockerCompiledExecutionSession(submissionId, sourceCode);
    }

    private ExecutionResult runDockerContainer(String containerName, Path tempDir, String scriptName) throws IOException, InterruptedException {
        String mountPath = tempDir.toAbsolutePath().toString().replace('\\', '/');

        List<String> command = new ArrayList<>();
        command.add("docker");
        command.add("run");
        command.add("--pull");
        command.add("never");
        command.add("--name");
        command.add(containerName);
        command.add("--rm");
        command.add("--network");
        command.add("none");
        command.add("--memory");
        command.add(properties.getMemoryLimit());
        command.add("--memory-swap");
        command.add(properties.getMemoryLimit());
        command.add("--cpus");
        command.add(properties.getCpuLimit());
        command.add("--pids-limit");
        command.add(String.valueOf(properties.getPidsLimit()));
        command.add("--security-opt");
        command.add("no-new-privileges:true");
        command.add("--user");
        command.add("1000:1000");
        command.add("-v");
        command.add(mountPath + ":/sandbox:rw");
        command.add("-w");
        command.add("/sandbox");
        command.add(properties.getDockerImage());
        command.add("sh");
        command.add(scriptName);

        log.debug("Executing Docker command: {}", String.join(" ", command));

        ProcessBuilder pb = new ProcessBuilder(command);
        pb.redirectErrorStream(true);

        long startTime = System.currentTimeMillis();
        Process process = pb.start();

        CompletableFuture<String> outputReader = CompletableFuture.supplyAsync(() -> {
            StringBuilder sb = new StringBuilder();
            try (BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream(), StandardCharsets.UTF_8))) {
                char[] buffer = new char[4096];
                int read;
                int totalRead = 0;
                int maxBytes = Math.max(65536, properties.getMaxOutputSize() * 2 + 16384);
                while ((read = reader.read(buffer)) != -1) {
                    if (totalRead < maxBytes) {
                        int toAppend = Math.min(read, maxBytes - totalRead);
                        sb.append(buffer, 0, toAppend);
                        totalRead += toAppend;
                    }
                }
            } catch (IOException e) {
                log.debug("Stream reading interrupted: {}", e.getMessage());
            }
            return sb.toString();
        });

        boolean finished = process.waitFor(properties.getTimeoutMs(), TimeUnit.MILLISECONDS);

        if (!finished) {
            log.warn("Execution timed out after {} ms. Terminating container {}", properties.getTimeoutMs(), containerName);
            cleanupContainer(containerName);
            process.destroyForcibly();

            ExecutionResult result = new ExecutionResult();
            result.setStatus(ExecutionStatus.TIME_LIMIT_EXCEEDED);
            result.setExecutionTimeMs(properties.getTimeoutMs());
            result.setErrorMessage("Time Limit Exceeded: Process terminated after " + properties.getTimeoutMs() + "ms");
            return result;
        }

        String rawOutput;
        try {
            rawOutput = outputReader.get(2, TimeUnit.SECONDS);
        } catch (Exception e) {
            rawOutput = "";
        }

        long wallClockMs = System.currentTimeMillis() - startTime;
        return parseSandboxOutput(rawOutput, wallClockMs, process.exitValue());
    }

    private ExecutionResult parseSandboxOutput(String rawOutput, long fallbackDurationMs, int processExit) {
        ExecutionResult result = new ExecutionResult();

        if (processExit != 0 && !rawOutput.contains("===DEV_MIRROR_COMPILE_ERROR===") && !rawOutput.contains("===DEV_MIRROR_COMPILE_SUCCESS===")) {
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Docker execution failed (exit code " + processExit + "): " + truncateOutput(sanitizeHostPaths(rawOutput.trim())));
            return result;
        }

        if (rawOutput.contains("===DEV_MIRROR_COMPILE_ERROR===")) {
            result.setStatus(ExecutionStatus.COMPILE_ERROR);
            int startIdx = rawOutput.indexOf("===DEV_MIRROR_COMPILE_ERROR===") + "===DEV_MIRROR_COMPILE_ERROR===".length();
            String compileOutput = rawOutput.substring(startIdx).trim();
            result.setCompilerOutput(truncateOutput(sanitizeHostPaths(compileOutput)));
            result.setExecutionTimeMs(0L);
            return result;
        }

        Long execTimeMs = parseExecutionTimeMs(rawOutput);
        result.setExecutionTimeMs(execTimeMs != null ? execTimeMs : fallbackDurationMs);

        Long memoryUsedKb = parseMemoryUsedKb(rawOutput);
        result.setMemoryUsedKb(memoryUsedKb);

        String stdout = "";
        if (rawOutput.contains("===DEV_MIRROR_STDOUT===")) {
            int start = rawOutput.indexOf("===DEV_MIRROR_STDOUT===") + "===DEV_MIRROR_STDOUT===".length();
            int end = rawOutput.indexOf("===DEV_MIRROR_STDERR===", start);
            if (end != -1) {
                stdout = rawOutput.substring(start, end).trim();
            } else {
                stdout = rawOutput.substring(start).trim();
            }
        }

        String stderr = "";
        if (rawOutput.contains("===DEV_MIRROR_STDERR===")) {
            int start = rawOutput.indexOf("===DEV_MIRROR_STDERR===") + "===DEV_MIRROR_STDERR===".length();
            stderr = rawOutput.substring(start).trim();
        }

        if (rawOutput.contains("File size limit exceeded")
                || rawOutput.contains("Output limit exceeded")
                || rawOutput.contains("===DEV_MIRROR_OUTPUT_LIMIT_EXCEEDED===")) {
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Output limit exceeded: Program attempted to write more than allowed " + properties.getMaxOutputSize() + " bytes");
            result.setRuntimeOutput(!stdout.isBlank() ? truncateOutput(stdout) : truncateOutput(rawOutput));
            return result;
        }

        int runExit = 0;
        if (rawOutput.contains("===DEV_MIRROR_RUN_EXIT===")) {
            int start = rawOutput.indexOf("===DEV_MIRROR_RUN_EXIT===") + "===DEV_MIRROR_RUN_EXIT===".length();
            int end = rawOutput.indexOf("===DEV_MIRROR_TIME_METRICS===", start);
            if (end != -1) {
                String exitStr = rawOutput.substring(start, end).trim();
                try {
                    runExit = Integer.parseInt(exitStr);
                } catch (NumberFormatException ignored) {
                    runExit = 1;
                }
            }
        }

        result.setRuntimeOutput(truncateOutput(stdout));

        if (runExit == 0) {
            result.setStatus(ExecutionStatus.ACCEPTED);
        } else {
            result.setStatus(ExecutionStatus.RUNTIME_ERROR);
            result.setErrorMessage(truncateOutput(sanitizeHostPaths(!stderr.isBlank() ? stderr : "Runtime Error with exit code " + runExit)));
        }

        return result;
    }

    private Long parseExecutionTimeMs(String output) {
        Matcher matcher = ELAPSED_TIME_PATTERN.matcher(output);
        if (matcher.find()) {
            String hours = matcher.group(1);
            String mins = matcher.group(2);
            String secs = matcher.group(3);

            long totalMs = 0;
            if (hours != null) {
                totalMs += Long.parseLong(hours) * 3600_000L;
            }
            if (mins != null) {
                totalMs += Long.parseLong(mins) * 60_000L;
            }
            if (secs != null) {
                totalMs += (long) (Double.parseDouble(secs) * 1000.0);
            }
            return totalMs;
        }
        return null;
    }

    private Long parseMemoryUsedKb(String output) {
        Matcher matcher = MAX_RSS_PATTERN.matcher(output);
        if (matcher.find()) {
            try {
                return Long.parseLong(matcher.group(1));
            } catch (NumberFormatException ignored) {
            }
        }
        return null;
    }

    private String buildRunnerScript(String compileUnitName, String runClassName) {
        int maxBytes = properties.getMaxOutputSize();
        int ulimitBlocks = Math.max(16, (maxBytes + 511) / 512 + 8);

        return "#!/bin/sh\n" +
                "javac " + compileUnitName + ".java > compile.log 2>&1\n" +
                "COMPILE_EXIT=$?\n" +
                "if [ $COMPILE_EXIT -ne 0 ]; then\n" +
                "  echo '===DEV_MIRROR_COMPILE_ERROR==='\n" +
                "  cat compile.log | head -c " + maxBytes + "\n" +
                "  exit 42\n" +
                "fi\n" +
                "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                "ulimit -f " + ulimitBlocks + "\n" +
                "/usr/bin/time -v -o time.log java " + runClassName + " < input.txt > stdout.log 2> stderr.log\n" +
                "RUN_EXIT=$?\n" +
                "echo '===DEV_MIRROR_RUN_EXIT==='\n" +
                "echo \"$RUN_EXIT\"\n" +
                "echo '===DEV_MIRROR_TIME_METRICS==='\n" +
                "cat time.log\n" +
                "STDOUT_SIZE=$(stat -c %s stdout.log 2>/dev/null || wc -c < stdout.log 2>/dev/null || echo 0)\n" +
                "STDERR_SIZE=$(stat -c %s stderr.log 2>/dev/null || wc -c < stderr.log 2>/dev/null || echo 0)\n" +
                "if [ \"$STDOUT_SIZE\" -gt " + maxBytes + " ] || [ \"$STDERR_SIZE\" -gt " + maxBytes + " ]; then\n" +
                "  echo '===DEV_MIRROR_OUTPUT_LIMIT_EXCEEDED==='\n" +
                "  echo 'Output limit exceeded'\n" +
                "fi\n" +
                "echo '===DEV_MIRROR_STDOUT==='\n" +
                "cat stdout.log 2>/dev/null | head -c " + maxBytes + "\n" +
                "echo '===DEV_MIRROR_STDERR==='\n" +
                "cat stderr.log 2>/dev/null | head -c " + maxBytes + "\n" +
                "exit $RUN_EXIT\n";
    }

    private String extractSourceFileName(String sourceCode) {
        Matcher publicMatcher = PUBLIC_CLASS_PATTERN.matcher(sourceCode);
        if (publicMatcher.find()) {
            return publicMatcher.group(1);
        }
        Matcher classMatcher = ANY_CLASS_PATTERN.matcher(sourceCode);
        while (classMatcher.find()) {
            String name = classMatcher.group(1);
            if (!"DevMirrorRunner".equals(name)) {
                return name;
            }
        }
        return "Main";
    }

    private String extractExecutionClassName(String sourceCode) {
        if (sourceCode.contains("class DevMirrorRunner")) {
            return "DevMirrorRunner";
        }
        Matcher mainMatcher = Pattern.compile("(?:public\\s+static\\s+void\\s+main|static\\s+public\\s+void\\s+main)").matcher(sourceCode);
        if (mainMatcher.find()) {
            int mainPos = mainMatcher.start();
            String beforeMain = sourceCode.substring(0, mainPos);
            Matcher classMatcher = Pattern.compile("class\\s+([A-Za-z0-9_$]+)").matcher(beforeMain);
            String lastClass = null;
            while (classMatcher.find()) {
                lastClass = classMatcher.group(1);
            }
            if (lastClass != null) {
                return lastClass;
            }
        }
        return extractSourceFileName(sourceCode);
    }

    private String sanitizeSourceCode(String sourceCode) {
        return PACKAGE_PATTERN.matcher(sourceCode).replaceAll("// package declaration removed for isolated sandbox execution\n");
    }

    private String sanitizeHostPaths(String text) {
        if (text == null) return null;
        return text.replace("/sandbox/", "");
    }

    private String truncateOutput(String output) {
        if (output == null) return null;
        if (output.length() > properties.getMaxOutputSize()) {
            return output.substring(0, properties.getMaxOutputSize()) + "\n... [Output Truncated]";
        }
        return output;
    }

    private void cleanupContainer(String containerName) {
        if (containerName == null || containerName.isBlank()) {
            return;
        }
        try {
            Process killProcess = new ProcessBuilder("docker", "rm", "-f", containerName)
                    .redirectErrorStream(true)
                    .start();
            killProcess.waitFor(3, TimeUnit.SECONDS);
        } catch (Exception e) {
            log.debug("Container cleanup attempt for {}: {}", containerName, e.getMessage());
        }
    }

    private void deleteDirectoryQuietly(Path path) {
        if (path == null || !Files.exists(path)) {
            return;
        }
        try (Stream<Path> walk = Files.walk(path)) {
            walk.sorted(Comparator.reverseOrder())
                    .map(Path::toFile)
                    .forEach(File::delete);
        } catch (Exception e) {
            log.debug("Failed to delete temp sandbox directory {}: {}", path, e.getMessage());
        }
    }

    /**
     * Inner class implementing {@link CompiledExecutionSession}.
     * Compiles once inside Docker and executes each test case in a separate isolated container.
     */
    private class DockerCompiledExecutionSession implements CompiledExecutionSession {

        private final Long submissionId;
        private final String sourceCode;
        private final String sourceFileName;
        private final String runClassName;
        private Path tempDir;
        private boolean compiled = false;
        private ExecutionResult compilationResult;

        public DockerCompiledExecutionSession(Long submissionId, String sourceCode) {
            this.submissionId = submissionId;
            this.sourceCode = sourceCode;
            this.sourceFileName = extractSourceFileName(sourceCode);
            this.runClassName = extractExecutionClassName(sourceCode);
        }

        @Override
        public ExecutionResult compile() {
            if (!properties.isEnabled()) {
                compilationResult = ExecutionResult.pending();
                return compilationResult;
            }

            if (sourceCode == null || sourceCode.isBlank()) {
                throw new IllegalArgumentException("Source code must not be null or blank");
            }

            if (sourceCode.length() > properties.getMaxSourceSize()) {
                compilationResult = new ExecutionResult();
                compilationResult.setStatus(ExecutionStatus.ERROR);
                compilationResult.setErrorMessage("Source code size exceeds maximum limit of " + properties.getMaxSourceSize() + " bytes");
                return compilationResult;
            }

            if (!isAvailable()) {
                compilationResult = new ExecutionResult();
                compilationResult.setStatus(ExecutionStatus.ERROR);
                compilationResult.setErrorMessage("Docker execution environment is not available on the server");
                return compilationResult;
            }

            String sanitizedSource = sanitizeSourceCode(sourceCode);
            String containerName = "devmirror-compile-" + (submissionId != null ? submissionId : "0") + "-" + UUID.randomUUID().toString().substring(0, 8);

            try {
                this.tempDir = Files.createTempDirectory("devmirror-exec-" + (submissionId != null ? submissionId : "0") + "-");

                Path sourceFile = tempDir.resolve(sourceFileName + ".java");
                Files.writeString(sourceFile, sanitizedSource, StandardCharsets.UTF_8);

                int maxBytes = properties.getMaxOutputSize();
                String compileScriptContent = "#!/bin/sh\n" +
                        "javac " + sourceFileName + ".java > compile.log 2>&1\n" +
                        "COMPILE_EXIT=$?\n" +
                        "if [ $COMPILE_EXIT -ne 0 ]; then\n" +
                        "  echo '===DEV_MIRROR_COMPILE_ERROR==='\n" +
                        "  cat compile.log | head -c " + maxBytes + "\n" +
                        "  exit 42\n" +
                        "fi\n" +
                        "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                        "exit 0\n";

                Path compileScript = tempDir.resolve("compile.sh");
                Files.writeString(compileScript, compileScriptContent, StandardCharsets.UTF_8);

                ExecutionResult res = runDockerContainer(containerName, tempDir, "compile.sh");
                this.compilationResult = res;
                if (res.getStatus() == ExecutionStatus.ACCEPTED) {
                    this.compiled = true;
                }
                return res;

            } catch (Exception e) {
                log.error("Compilation failed for submission {}: {}", submissionId, e.getMessage(), e);
                compilationResult = new ExecutionResult();
                compilationResult.setStatus(ExecutionStatus.ERROR);
                compilationResult.setErrorMessage("Docker compilation failure: " + e.getMessage());
                return compilationResult;
            } finally {
                cleanupContainer(containerName);
            }
        }

        @Override
        public ExecutionResult executeTestCase(String stdin) {
            if (!compiled || tempDir == null) {
                return compilationResult != null ? compilationResult : ExecutionResult.pending();
            }

            String containerName = "devmirror-test-" + (submissionId != null ? submissionId : "0") + "-" + UUID.randomUUID().toString().substring(0, 8);
            try {
                Path inputFile = tempDir.resolve("input.txt");
                Files.writeString(inputFile, stdin != null ? stdin : "", StandardCharsets.UTF_8);

                int maxBytes = properties.getMaxOutputSize();
                int ulimitBlocks = Math.max(16, (maxBytes + 511) / 512 + 8);

                String testScriptContent = "#!/bin/sh\n" +
                        "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                        "ulimit -f " + ulimitBlocks + "\n" +
                        "/usr/bin/time -v -o time.log java " + runClassName + " < input.txt > stdout.log 2> stderr.log\n" +
                        "RUN_EXIT=$?\n" +
                        "echo '===DEV_MIRROR_RUN_EXIT==='\n" +
                        "echo \"$RUN_EXIT\"\n" +
                        "echo '===DEV_MIRROR_TIME_METRICS==='\n" +
                        "cat time.log\n" +
                        "STDOUT_SIZE=$(stat -c %s stdout.log 2>/dev/null || wc -c < stdout.log 2>/dev/null || echo 0)\n" +
                        "STDERR_SIZE=$(stat -c %s stderr.log 2>/dev/null || wc -c < stderr.log 2>/dev/null || echo 0)\n" +
                        "if [ \"$STDOUT_SIZE\" -gt " + maxBytes + " ] || [ \"$STDERR_SIZE\" -gt " + maxBytes + " ]; then\n" +
                        "  echo '===DEV_MIRROR_OUTPUT_LIMIT_EXCEEDED==='\n" +
                        "  echo 'Output limit exceeded'\n" +
                        "fi\n" +
                        "echo '===DEV_MIRROR_STDOUT==='\n" +
                        "cat stdout.log 2>/dev/null | head -c " + maxBytes + "\n" +
                        "echo '===DEV_MIRROR_STDERR==='\n" +
                        "cat stderr.log 2>/dev/null | head -c " + maxBytes + "\n" +
                        "exit $RUN_EXIT\n";

                Path testScript = tempDir.resolve("run_test.sh");
                Files.writeString(testScript, testScriptContent, StandardCharsets.UTF_8);

                return runDockerContainer(containerName, tempDir, "run_test.sh");

            } catch (Exception e) {
                log.error("Test case execution error for submission {}: {}", submissionId, e.getMessage(), e);
                ExecutionResult result = new ExecutionResult();
                result.setStatus(ExecutionStatus.ERROR);
                result.setErrorMessage("Test case Docker execution failure: " + e.getMessage());
                return result;
            } finally {
                cleanupContainer(containerName);
            }
        }

        @Override
        public void close() {
            deleteDirectoryQuietly(tempDir);
        }
    }
}
