package com.devmirror.execution.strategy;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.execution.CodeExecutionStrategy;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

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
 * Reusable abstract base class providing secure Docker container lifecycle and sandbox boundaries
 * for all programming languages.
 * Enforces strict network isolation, PID/memory/CPU constraints, non-root execution, and timeout safety.
 */
public abstract class AbstractDockerExecutionStrategy implements CodeExecutionStrategy {

    private static final Logger log = LoggerFactory.getLogger(AbstractDockerExecutionStrategy.class);

    private static final Pattern ELAPSED_TIME_PATTERN = Pattern.compile("Elapsed \\(wall clock\\) time \\(h:mm:ss or m:ss\\): (?:(\\d+)h\\s*)?(?:(\\d+)m\\s*)?([0-9.]+)s");
    private static final Pattern MAX_RSS_PATTERN = Pattern.compile("Maximum resident set size \\(kbytes\\):\\s*(\\d+)");

    protected final ExecutionProperties properties;

    protected AbstractDockerExecutionStrategy(ExecutionProperties properties) {
        this.properties = properties;
    }

    /**
     * Docker image utilized for compiling and running code in this language.
     */
    protected abstract String getDockerImage();

    /**
     * Source file name (e.g. "Main.java", "main.py", "main.cpp", "main.c", "main.js").
     */
    protected abstract String getSourceFileName(String sourceCode);

    /**
     * Hook to sanitize or preprocess user source code if necessary.
     */
    protected String sanitizeSource(String sourceCode) {
        return sourceCode;
    }

    /**
     * Generates shell script for single-shot compilation and execution with input.txt.
     */
    protected abstract String buildRunnerScript(String sourceFileName, String sourceCode);

    /**
     * Generates shell script for compilation only (used in CompiledExecutionSession).
     */
    protected abstract String buildCompileScript(String sourceFileName, String sourceCode);

    /**
     * Generates shell script for running a single test case against precompiled code (or script with input).
     */
    protected abstract String buildTestScript(String sourceFileName, String sourceCode);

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
            log.warn("Docker availability check failed for {}: {}", getLanguage(), e.getMessage());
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
            log.error("Docker daemon is not reachable for executing submission {} in language {}", submissionId, getLanguage());
            ExecutionResult result = new ExecutionResult();
            result.setStatus(ExecutionStatus.ERROR);
            result.setErrorMessage("Docker execution environment is not available on the server");
            return result;
        }

        String sourceFileName = getSourceFileName(sourceCode);
        String sanitizedSource = sanitizeSource(sourceCode);

        String containerName = "devmirror-sandbox-" + (submissionId != null ? submissionId : "0") + "-" + UUID.randomUUID().toString().substring(0, 8);
        Path tempDir = null;

        try {
            tempDir = Files.createTempDirectory("devmirror-exec-" + (submissionId != null ? submissionId : "0") + "-");

            // Write source file
            Path sourceFile = tempDir.resolve(sourceFileName);
            Files.writeString(sourceFile, sanitizedSource, StandardCharsets.UTF_8);

            // Write input.txt
            Path inputFile = tempDir.resolve("input.txt");
            Files.writeString(inputFile, stdin != null ? stdin : "", StandardCharsets.UTF_8);

            // Write run.sh runner script
            Path runnerScript = tempDir.resolve("run.sh");
            String scriptContent = buildRunnerScript(sourceFileName, sanitizedSource);
            Files.writeString(runnerScript, scriptContent, StandardCharsets.UTF_8);

            // Execute in Docker
            return runDockerContainer(containerName, tempDir, "run.sh");

        } catch (Exception e) {
            log.error("Execution error for submission {} in {}: {}", submissionId, getLanguage(), e.getMessage(), e);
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
        return new GenericCompiledExecutionSession(submissionId, sourceCode);
    }

    protected ExecutionResult runDockerContainer(String containerName, Path tempDir, String scriptName) throws IOException, InterruptedException {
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
        command.add(getDockerImage());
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

    protected ExecutionResult parseSandboxOutput(String rawOutput, long fallbackDurationMs, int processExit) {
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

    protected Long parseExecutionTimeMs(String output) {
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

    protected Long parseMemoryUsedKb(String output) {
        Matcher matcher = MAX_RSS_PATTERN.matcher(output);
        if (matcher.find()) {
            try {
                return Long.parseLong(matcher.group(1));
            } catch (NumberFormatException ignored) {
            }
        }
        return null;
    }

    protected String sanitizeHostPaths(String text) {
        if (text == null) return null;
        return text.replace("/sandbox/", "");
    }

    protected String truncateOutput(String output) {
        if (output == null) return null;
        if (output.length() > properties.getMaxOutputSize()) {
            return output.substring(0, properties.getMaxOutputSize()) + "\n... [Output Truncated]";
        }
        return output;
    }

    protected void cleanupContainer(String containerName) {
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

    protected void deleteDirectoryQuietly(Path path) {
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
     * Generic CompiledExecutionSession implementation reusing the strategy's container runner.
     */
    protected class GenericCompiledExecutionSession implements CompiledExecutionSession {

        private final Long submissionId;
        private final String sourceCode;
        private final String sourceFileName;
        private Path tempDir;
        private boolean compiled = false;
        private ExecutionResult compilationResult;

        public GenericCompiledExecutionSession(Long submissionId, String sourceCode) {
            this.submissionId = submissionId;
            this.sourceCode = sourceCode;
            this.sourceFileName = getSourceFileName(sourceCode);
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

            String sanitizedSource = sanitizeSource(sourceCode);
            String containerName = "devmirror-compile-" + (submissionId != null ? submissionId : "0") + "-" + UUID.randomUUID().toString().substring(0, 8);

            try {
                this.tempDir = Files.createTempDirectory("devmirror-exec-" + (submissionId != null ? submissionId : "0") + "-");

                Path sourceFile = tempDir.resolve(sourceFileName);
                Files.writeString(sourceFile, sanitizedSource, StandardCharsets.UTF_8);

                String compileScriptContent = buildCompileScript(sourceFileName, sanitizedSource);
                Path compileScript = tempDir.resolve("compile.sh");
                Files.writeString(compileScript, compileScriptContent, StandardCharsets.UTF_8);

                ExecutionResult res = runDockerContainer(containerName, tempDir, "compile.sh");
                this.compilationResult = res;
                if (res.getStatus() == ExecutionStatus.ACCEPTED) {
                    this.compiled = true;
                }
                return res;

            } catch (Exception e) {
                log.error("Compilation failed for submission {} in {}: {}", submissionId, getLanguage(), e.getMessage(), e);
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

                String testScriptContent = buildTestScript(sourceFileName, sourceCode);
                Path testScript = tempDir.resolve("run_test.sh");
                Files.writeString(testScript, testScriptContent, StandardCharsets.UTF_8);

                return runDockerContainer(containerName, tempDir, "run_test.sh");

            } catch (Exception e) {
                log.error("Test case execution error for submission {} in {}: {}", submissionId, getLanguage(), e.getMessage(), e);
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
