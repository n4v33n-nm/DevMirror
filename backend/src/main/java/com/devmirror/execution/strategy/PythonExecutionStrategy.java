package com.devmirror.execution.strategy;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.entity.SupportedLanguage;
import org.springframework.stereotype.Component;

/**
 * Docker execution strategy for Python 3.
 * Uses python:3-alpine for executing Python programs in isolated Docker sandboxes.
 */
@Component
public class PythonExecutionStrategy extends AbstractDockerExecutionStrategy {

    public PythonExecutionStrategy(ExecutionProperties properties) {
        super(properties);
    }

    @Override
    public SupportedLanguage getLanguage() {
        return SupportedLanguage.PYTHON;
    }

    @Override
    protected String getDockerImage() {
        return properties.getPythonDockerImage();
    }

    @Override
    protected String getSourceFileName(String sourceCode) {
        return "main.py";
    }

    @Override
    protected String buildRunnerScript(String sourceFileName, String sourceCode) {
        int maxBytes = properties.getMaxOutputSize();
        int ulimitBlocks = Math.max(16, (maxBytes + 511) / 512 + 8);

        return "#!/bin/sh\n" +
                "python -m py_compile " + sourceFileName + " > compile.log 2>&1\n" +
                "COMPILE_EXIT=$?\n" +
                "if [ $COMPILE_EXIT -ne 0 ]; then\n" +
                "  echo '===DEV_MIRROR_COMPILE_ERROR==='\n" +
                "  cat compile.log | head -c " + maxBytes + "\n" +
                "  exit 42\n" +
                "fi\n" +
                "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                "ulimit -f " + ulimitBlocks + "\n" +
                "/usr/bin/time -v -o time.log python -u " + sourceFileName + " < input.txt > stdout.log 2> stderr.log\n" +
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

    @Override
    protected String buildCompileScript(String sourceFileName, String sourceCode) {
        int maxBytes = properties.getMaxOutputSize();

        return "#!/bin/sh\n" +
                "python -m py_compile " + sourceFileName + " > compile.log 2>&1\n" +
                "COMPILE_EXIT=$?\n" +
                "if [ $COMPILE_EXIT -ne 0 ]; then\n" +
                "  echo '===DEV_MIRROR_COMPILE_ERROR==='\n" +
                "  cat compile.log | head -c " + maxBytes + "\n" +
                "  exit 42\n" +
                "fi\n" +
                "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                "exit 0\n";
    }

    @Override
    protected String buildTestScript(String sourceFileName, String sourceCode) {
        int maxBytes = properties.getMaxOutputSize();
        int ulimitBlocks = Math.max(16, (maxBytes + 511) / 512 + 8);

        return "#!/bin/sh\n" +
                "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                "ulimit -f " + ulimitBlocks + "\n" +
                "/usr/bin/time -v -o time.log python -u " + sourceFileName + " < input.txt > stdout.log 2> stderr.log\n" +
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
}
