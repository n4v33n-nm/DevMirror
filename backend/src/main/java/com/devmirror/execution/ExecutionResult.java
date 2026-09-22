package com.devmirror.execution;

/**
 * Result model capturing the outcome of code execution and evaluation.
 * Omits internal host paths and sensitive server details.
 */
public class ExecutionResult {

    private ExecutionStatus status;
    private Long executionTimeMs;
    private Long memoryUsedKb;
    private Integer passedTestCases;
    private Integer totalTestCases;
    private String compilerOutput;
    private String runtimeOutput;
    private String errorMessage;

    public ExecutionResult() {
    }

    public ExecutionResult(
            ExecutionStatus status,
            Long executionTimeMs,
            Long memoryUsedKb,
            Integer passedTestCases,
            Integer totalTestCases,
            String compilerOutput,
            String runtimeOutput,
            String errorMessage
    ) {
        this.status = status;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
        this.passedTestCases = passedTestCases;
        this.totalTestCases = totalTestCases;
        this.compilerOutput = compilerOutput;
        this.runtimeOutput = runtimeOutput;
        this.errorMessage = errorMessage;
    }

    /**
     * Creates a safe default placeholder result with PENDING status.
     * Indicates that execution has been queued/registered but not evaluated.
     */
    public static ExecutionResult pending() {
        return new ExecutionResult(
                ExecutionStatus.PENDING,
                null,
                null,
                0,
                0,
                null,
                null,
                null
        );
    }

    public ExecutionStatus getStatus() {
        return status;
    }

    public void setStatus(ExecutionStatus status) {
        this.status = status;
    }

    public Long getExecutionTimeMs() {
        return executionTimeMs;
    }

    public void setExecutionTimeMs(Long executionTimeMs) {
        this.executionTimeMs = executionTimeMs;
    }

    public Long getMemoryUsedKb() {
        return memoryUsedKb;
    }

    public void setMemoryUsedKb(Long memoryUsedKb) {
        this.memoryUsedKb = memoryUsedKb;
    }

    public Integer getPassedTestCases() {
        return passedTestCases;
    }

    public void setPassedTestCases(Integer passedTestCases) {
        this.passedTestCases = passedTestCases;
    }

    public Integer getTotalTestCases() {
        return totalTestCases;
    }

    public void setTotalTestCases(Integer totalTestCases) {
        this.totalTestCases = totalTestCases;
    }

    public String getCompilerOutput() {
        return compilerOutput;
    }

    public void setCompilerOutput(String compilerOutput) {
        this.compilerOutput = compilerOutput;
    }

    public String getRuntimeOutput() {
        return runtimeOutput;
    }

    public void setRuntimeOutput(String runtimeOutput) {
        this.runtimeOutput = runtimeOutput;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }
}
