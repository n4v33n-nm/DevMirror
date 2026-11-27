package com.devmirror.execution.strategy;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.entity.SupportedLanguage;
import org.springframework.stereotype.Component;

/**
 * Docker execution strategy for C++17.
 * Uses gcc:13 to compile with g++ -std=c++17 -O2 and execute in isolated Docker containers.
 */
@Component
public class CppExecutionStrategy extends AbstractDockerExecutionStrategy {

    public CppExecutionStrategy(ExecutionProperties properties) {
        super(properties);
    }

    @Override
    public SupportedLanguage getLanguage() {
        return SupportedLanguage.CPP;
    }

    @Override
    protected String getDockerImage() {
        return properties.getGccDockerImage();
    }

    @Override
    protected String getSourceFileName(String sourceCode) {
        return "main.cpp";
    }

    @Override
    protected String buildRunnerScript(String sourceFileName, String sourceCode) {
        int maxBytes = properties.getMaxOutputSize();
        int ulimitBlocks = Math.max(16, (maxBytes + 511) / 512 + 8);

        return "#!/bin/sh\n" +
                "g++ -std=c++17 -O2 " + sourceFileName + " -o main > compile.log 2>&1\n" +
                "COMPILE_EXIT=$?\n" +
                "if [ $COMPILE_EXIT -ne 0 ]; then\n" +
                "  echo '===DEV_MIRROR_COMPILE_ERROR==='\n" +
                "  cat compile.log | head -c " + maxBytes + "\n" +
                "  exit 42\n" +
                "fi\n" +
                "echo '===DEV_MIRROR_COMPILE_SUCCESS==='\n" +
                "ulimit -f " + ulimitBlocks + "\n" +
                "if [ -x /usr/bin/time ]; then\n" +
                "  /usr/bin/time -v -o time.log ./main < input.txt > stdout.log 2> stderr.log\n" +
                "  RUN_EXIT=$?\n" +
                "else\n" +
                "  START_MS=$(date +%s%3N 2>/dev/null || echo 0)\n" +
                "  ./main < input.txt > stdout.log 2> stderr.log\n" +
                "  RUN_EXIT=$?\n" +
                "  END_MS=$(date +%s%3N 2>/dev/null || echo 0)\n" +
                "  DIFF_MS=$((END_MS - START_MS))\n" +
                "  echo \"Elapsed (wall clock) time (h:mm:ss or m:ss): 0m $(awk -v d=\"$DIFF_MS\" 'BEGIN {printf \"%.3f\", d/1000}')s\" > time.log\n" +
                "fi\n" +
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
                "g++ -std=c++17 -O2 " + sourceFileName + " -o main > compile.log 2>&1\n" +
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
                "if [ -x /usr/bin/time ]; then\n" +
                "  /usr/bin/time -v -o time.log ./main < input.txt > stdout.log 2> stderr.log\n" +
                "  RUN_EXIT=$?\n" +
                "else\n" +
                "  START_MS=$(date +%s%3N 2>/dev/null || echo 0)\n" +
                "  ./main < input.txt > stdout.log 2> stderr.log\n" +
                "  RUN_EXIT=$?\n" +
                "  END_MS=$(date +%s%3N 2>/dev/null || echo 0)\n" +
                "  DIFF_MS=$((END_MS - START_MS))\n" +
                "  echo \"Elapsed (wall clock) time (h:mm:ss or m:ss): 0m $(awk -v d=\"$DIFF_MS\" 'BEGIN {printf \"%.3f\", d/1000}')s\" > time.log\n" +
                "fi\n" +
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
