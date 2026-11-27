package com.devmirror.dto;

import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;

/**
 * Result DTO returned by the transient Run Code endpoint.
 * Contains execution outcome, output, compiler/runtime diagnostics, and performance metrics.
 * Strictly guarantees that no hidden test data or internal host paths are returned.
 */
public class CodeRunResponse {

    private String status;
    private String executionStatus;
    private String verdict;
    private String actualOutput;
    private String output;
    private String expectedOutput;
    private String compilerOutput;
    private String errorMessage;
    private Long executionTimeMs;
    private Long memoryUsedKb;

    public CodeRunResponse() {
    }

    public CodeRunResponse(
            String status,
            String executionStatus,
            String verdict,
            String actualOutput,
            String expectedOutput,
            String compilerOutput,
            String errorMessage,
            Long executionTimeMs,
            Long memoryUsedKb
    ) {
        this.status = status;
        this.executionStatus = executionStatus;
        this.verdict = verdict;
        this.actualOutput = actualOutput;
        this.output = actualOutput;
        this.expectedOutput = expectedOutput;
        this.compilerOutput = compilerOutput;
        this.errorMessage = errorMessage;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
    }

    public CodeRunResponse(
            ExecutionStatus status,
            String output,
            String compilerOutput,
            String errorMessage,
            Long executionTimeMs,
            Long memoryUsedKb
    ) {
        this.status = status != null ? status.name() : null;
        this.executionStatus = status == ExecutionStatus.ACCEPTED ? "SUCCEEDED" : (status != null ? status.name() : null);
        this.verdict = status != null ? status.name() : null;
        this.actualOutput = output;
        this.output = output;
        this.expectedOutput = null;
        this.compilerOutput = compilerOutput;
        this.errorMessage = errorMessage;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
    }

    /**
     * Factory method creating a safe user-facing response from an {@link ExecutionResult}.
     */
    public static CodeRunResponse fromExecutionResult(ExecutionResult result) {
        if (result == null) {
            return new CodeRunResponse(ExecutionStatus.ERROR, null, null, "No execution result generated", 0L, null);
        }

        return new CodeRunResponse(
                result.getStatus(),
                result.getRuntimeOutput(),
                result.getCompilerOutput(),
                result.getErrorMessage(),
                result.getExecutionTimeMs(),
                result.getMemoryUsedKb()
        );
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getExecutionStatus() {
        return executionStatus;
    }

    public void setExecutionStatus(String executionStatus) {
        this.executionStatus = executionStatus;
    }

    public String getVerdict() {
        return verdict;
    }

    public void setVerdict(String verdict) {
        this.verdict = verdict;
    }

    public String getActualOutput() {
        return actualOutput != null ? actualOutput : output;
    }

    public void setActualOutput(String actualOutput) {
        this.actualOutput = actualOutput;
        if (this.output == null) {
            this.output = actualOutput;
        }
    }

    public String getOutput() {
        return output != null ? output : actualOutput;
    }

    public void setOutput(String output) {
        this.output = output;
        if (this.actualOutput == null) {
            this.actualOutput = output;
        }
    }

    public String getExpectedOutput() {
        return expectedOutput;
    }

    public void setExpectedOutput(String expectedOutput) {
        this.expectedOutput = expectedOutput;
    }

    public String getCompilerOutput() {
        return compilerOutput;
    }

    public void setCompilerOutput(String compilerOutput) {
        this.compilerOutput = compilerOutput;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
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
}
