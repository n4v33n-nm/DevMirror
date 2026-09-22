package com.devmirror.execution;

/**
 * Contract for executing Java code within an isolated execution sandbox.
 * Guarantees that user-submitted code is never compiled or executed inside the Spring Boot host JVM.
 */
public interface JavaExecutionSandbox {

    /**
     * Executes the submitted Java code in an isolated environment without stdin.
     *
     * @param submissionId submission database identifier (used for correlation and logging)
     * @param sourceCode   raw Java source code to compile and run
     * @return outcome of the compilation and execution
     */
    ExecutionResult execute(Long submissionId, String sourceCode);

    /**
     * Executes the submitted Java code with stdin in an isolated environment.
     *
     * @param submissionId submission database identifier
     * @param sourceCode   raw Java source code to compile and run
     * @param stdin        standard input to feed to the process
     * @return outcome of the compilation and execution
     */
    ExecutionResult execute(Long submissionId, String sourceCode, String stdin);

    /**
     * Creates an isolated compiled execution session to compile once in Docker and evaluate multiple test cases.
     *
     * @param submissionId submission database identifier
     * @param sourceCode   source code to compile
     * @return compiled execution session
     */
    CompiledExecutionSession createSession(Long submissionId, String sourceCode);

    /**
     * Checks if the sandbox environment (e.g. Docker daemon) is currently available and healthy.
     *
     * @return true if the execution sandbox can accept execution requests, false otherwise
     */
    boolean isAvailable();
}
