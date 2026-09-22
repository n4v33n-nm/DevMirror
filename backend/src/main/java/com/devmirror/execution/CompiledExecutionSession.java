package com.devmirror.execution;

/**
 * Represents an isolated compiled session for evaluating multiple test cases against precompiled Java classes.
 * Ensures the code is compiled once inside Docker and each test case is run in a fresh isolated container.
 */
public interface CompiledExecutionSession extends AutoCloseable {

    /**
     * Performs compilation in an isolated Docker container.
     *
     * @return compilation result (ACCEPTED if compilation succeeded, COMPILE_ERROR if failed)
     */
    ExecutionResult compile();

    /**
     * Runs a single test case against the precompiled code inside a fresh isolated container.
     *
     * @param stdin input to supply to the program via standard input
     * @return execution result capturing status, output, metrics, and error message
     */
    ExecutionResult executeTestCase(String stdin);

    /**
     * Cleans up all working directories and temporary files on the host.
     */
    @Override
    void close();
}
