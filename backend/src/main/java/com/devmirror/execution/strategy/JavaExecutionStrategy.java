package com.devmirror.execution.strategy;

import com.devmirror.entity.SupportedLanguage;
import com.devmirror.execution.CodeExecutionStrategy;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.JavaExecutionSandbox;
import org.springframework.stereotype.Component;

/**
 * Docker execution strategy for Java 17.
 * Reuses the existing, production-proven {@link JavaExecutionSandbox} to ensure
 * 100% backward compatibility and seamless integration with existing tests.
 */
@Component
public class JavaExecutionStrategy implements CodeExecutionStrategy {

    private final JavaExecutionSandbox javaExecutionSandbox;

    public JavaExecutionStrategy(JavaExecutionSandbox javaExecutionSandbox) {
        this.javaExecutionSandbox = javaExecutionSandbox;
    }

    @Override
    public SupportedLanguage getLanguage() {
        return SupportedLanguage.JAVA;
    }

    @Override
    public ExecutionResult execute(Long submissionId, String sourceCode) {
        return javaExecutionSandbox.execute(submissionId, sourceCode);
    }

    @Override
    public ExecutionResult execute(Long submissionId, String sourceCode, String input) {
        return javaExecutionSandbox.execute(submissionId, sourceCode, input);
    }

    @Override
    public CompiledExecutionSession createSession(Long submissionId, String sourceCode) {
        return javaExecutionSandbox.createSession(submissionId, sourceCode);
    }

    @Override
    public boolean isAvailable() {
        return javaExecutionSandbox.isAvailable();
    }
}
