package com.devmirror.execution;

import com.devmirror.entity.SupportedLanguage;

/**
 * Strategy interface defining code compilation and execution in an isolated Docker sandbox.
 * Each supported language provides an isolated strategy enforcing the same security constraints.
 */
public interface CodeExecutionStrategy {

    /**
     * Returns the programming language supported by this strategy.
     */
    SupportedLanguage getLanguage();

    /**
     * Executes the submitted source code without stdin in an isolated Docker container.
     */
    ExecutionResult execute(Long submissionId, String sourceCode);

    /**
     * Executes the submitted source code with stdin in an isolated Docker container.
     */
    ExecutionResult execute(Long submissionId, String sourceCode, String stdin);

    /**
     * Creates an isolated compiled execution session to compile once and evaluate multiple test cases.
     */
    CompiledExecutionSession createSession(Long submissionId, String sourceCode);

    /**
     * Checks if the execution sandbox (Docker daemon) is available.
     */
    boolean isAvailable();
}
