package com.devmirror.execution;

import java.util.concurrent.CompletableFuture;

/**
 * Service contract for code execution and language support validation.
 * Coordinates isolated execution evaluation without running code on the host JVM.
 */
public interface ExecutionService {

    /**
     * Accepts an execution request and evaluates it synchronously inside an isolated sandbox.
     *
     * @param request execution payload containing submission ID, language, and source code
     * @return execution result capturing status and metrics
     * @throws IllegalArgumentException if request is null, sourceCode is blank, or language is unsupported
     */
    ExecutionResult execute(ExecutionRequest request);

    /**
     * Asynchronously executes a submission in an isolated sandbox worker and updates the submission record.
     *
     * @param submissionId submission identifier to update upon completion
     * @param request      execution payload
     * @return future completing with the execution result
     */
    CompletableFuture<ExecutionResult> executeAsync(Long submissionId, ExecutionRequest request);

    /**
     * Checks if the given programming language is supported by the execution engine.
     *
     * @param language programming language string (e.g. "JAVA")
     * @return true if supported, false otherwise
     */
    boolean isLanguageSupported(String language);
}
