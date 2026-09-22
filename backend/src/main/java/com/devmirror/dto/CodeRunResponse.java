package com.devmirror.dto;

import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;

/**
 * Result DTO returned by the transient Run Code endpoint.
 * Contains execution outcome, output, compiler/runtime diagnostics, and performance metrics.
 * Strictly guarantees that no hidden test data or internal host paths are returned.
 */
public class CodeRunResponse {

    private ExecutionStatus status;
    private String output;
    private String compilerOutput;
    private String errorMessage;
    private Long executionTimeMs;
    private Long memoryUsedKb;

    public CodeRunResponse() {
    }

    public CodeRunResponse(
            ExecutionStatus status,
            String output,
            String compilerOutput,
            String errorMessage,
            Long executionTimeMs,
            Long memoryUsedKb
    ) {
        this.status = status;
        this.output = output;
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

    public ExecutionStatus getStatus() {
        return status;
    }

    public void setStatus(ExecutionStatus status) {
        this.status = status;
    }

    public String getOutput() {
        return output;
    }

    public void setOutput(String output) {
        this.output = output;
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
