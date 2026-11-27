package com.devmirror.execution.strategy;

import com.devmirror.config.ExecutionProperties;
import com.devmirror.entity.SupportedLanguage;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.impl.DockerJavaExecutionSandbox;
import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class MultiLanguageStrategyTest {

    private ExecutionProperties properties;
    private JavaExecutionStrategy javaStrategy;
    private PythonExecutionStrategy pythonStrategy;
    private CppExecutionStrategy cppStrategy;
    private CExecutionStrategy cStrategy;
    private JavaScriptExecutionStrategy jsStrategy;

    @BeforeEach
    void setUp() {
        properties = new ExecutionProperties();
        properties.setTimeoutMs(5000L);
        properties.setMemoryLimit("256m");
        properties.setCpuLimit("1.0");
        properties.setPidsLimit(64);
        properties.setMaxSourceSize(65536);
        properties.setMaxOutputSize(1048576);
        properties.setDockerImage("eclipse-temurin:17-jdk-alpine");
        properties.setPythonDockerImage("python:3-alpine");
        properties.setGccDockerImage("gcc:13");
        properties.setNodeDockerImage("node:alpine");
        properties.setEnabled(true);

        javaStrategy = new JavaExecutionStrategy(new DockerJavaExecutionSandbox(properties));
        pythonStrategy = new PythonExecutionStrategy(properties);
        cppStrategy = new CppExecutionStrategy(properties);
        cStrategy = new CExecutionStrategy(properties);
        jsStrategy = new JavaScriptExecutionStrategy(properties);
    }

    @Test
    @DisplayName("Strategy contract: Language and Docker image bindings match specification")
    void strategyContracts_matchSpecification() {
        assertThat(javaStrategy.getLanguage()).isEqualTo(SupportedLanguage.JAVA);

        assertThat(pythonStrategy.getLanguage()).isEqualTo(SupportedLanguage.PYTHON);
        assertThat(pythonStrategy.getDockerImage()).isEqualTo("python:3-alpine");
        assertThat(pythonStrategy.getSourceFileName("print('hi')")).isEqualTo("main.py");

        assertThat(cppStrategy.getLanguage()).isEqualTo(SupportedLanguage.CPP);
        assertThat(cppStrategy.getDockerImage()).isEqualTo("gcc:13");
        assertThat(cppStrategy.getSourceFileName("int main() {}")).isEqualTo("main.cpp");

        assertThat(cStrategy.getLanguage()).isEqualTo(SupportedLanguage.C);
        assertThat(cStrategy.getDockerImage()).isEqualTo("gcc:13");
        assertThat(cStrategy.getSourceFileName("int main() {}")).isEqualTo("main.c");

        assertThat(jsStrategy.getLanguage()).isEqualTo(SupportedLanguage.JAVASCRIPT);
        assertThat(jsStrategy.getDockerImage()).isEqualTo("node:alpine");
        assertThat(jsStrategy.getSourceFileName("console.log('hi');")).isEqualTo("main.js");
    }

    @Test
    @DisplayName("Runner scripts: Generated scripts contain compiler/interpreter commands and limits")
    void runnerScripts_containRequiredCommands() {
        String pyScript = pythonStrategy.buildRunnerScript("main.py", "print('hello')");
        assertThat(pyScript).contains("python -m py_compile main.py");
        assertThat(pyScript).contains("python -u main.py < input.txt");

        String cppScript = cppStrategy.buildRunnerScript("main.cpp", "int main() {}");
        assertThat(cppScript).contains("g++ -std=c++17 -O2 main.cpp -o main");
        assertThat(cppScript).contains("./main < input.txt");

        String cScript = cStrategy.buildRunnerScript("main.c", "int main() {}");
        assertThat(cScript).contains("gcc -std=c11 -O2 main.c -o main");
        assertThat(cScript).contains("./main < input.txt");

        String jsScript = jsStrategy.buildRunnerScript("main.js", "console.log('hello');");
        assertThat(jsScript).contains("node --check main.js");
        assertThat(jsScript).contains("node main.js < input.txt");
    }

    @Test
    @DisplayName("Java Docker execution (guarded): Executes simple program when Docker is running")
    void java_liveDockerExecution() {
        Assumptions.assumeTrue(javaStrategy.isAvailable(), "Docker daemon not available");
        String code = "public class Main { public static void main(String[] args) { System.out.println(\"Hello Java 17\"); } }";
        ExecutionResult result = javaStrategy.execute(9L, code);
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("Hello Java 17");
    }

    @Test
    @DisplayName("Python Docker execution (guarded): Executes simple program when Docker is running")
    void python_liveDockerExecution() {
        Assumptions.assumeTrue(pythonStrategy.isAvailable(), "Docker daemon not available");
        ExecutionResult result = pythonStrategy.execute(10L, "print('Hello from Python 3')");
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("Hello from Python 3");
    }

    @Test
    @DisplayName("C++ Docker execution (guarded): Compiles and executes C++17 when Docker is running")
    void cpp_liveDockerExecution() {
        Assumptions.assumeTrue(cppStrategy.isAvailable(), "Docker daemon not available");
        String code = "#include <iostream>\nint main() { std::cout << \"Hello C++17\" << std::endl; return 0; }";
        ExecutionResult result = cppStrategy.execute(11L, code);
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("Hello C++17");
    }

    @Test
    @DisplayName("C Docker execution (guarded): Compiles and executes C11 when Docker is running")
    void c_liveDockerExecution() {
        Assumptions.assumeTrue(cStrategy.isAvailable(), "Docker daemon not available");
        String code = "#include <stdio.h>\nint main() { printf(\"Hello C11\\n\"); return 0; }";
        ExecutionResult result = cStrategy.execute(12L, code);
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("Hello C11");
    }

    @Test
    @DisplayName("JavaScript Docker execution (guarded): Executes Node.js program when Docker is running")
    void js_liveDockerExecution() {
        Assumptions.assumeTrue(jsStrategy.isAvailable(), "Docker daemon not available");
        String code = "console.log('Hello Node.js');";
        ExecutionResult result = jsStrategy.execute(13L, code);
        assertThat(result.getStatus()).isEqualTo(ExecutionStatus.ACCEPTED);
        assertThat(result.getRuntimeOutput()).contains("Hello Node.js");
    }
}
