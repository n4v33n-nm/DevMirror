package com.devmirror.controller;

import com.devmirror.config.ProblemDataSeeder;
import com.devmirror.entity.Problem;
import com.devmirror.entity.User;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.repository.DeveloperProfileRepository;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.UserRepository;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Integration tests for the POST /api/code/run endpoint.
 * Validates authentication, valid execution, error handling (compile, runtime, timeout),
 * input validation, oversized request rejections, and strict non-persistence guarantees.
 */
@SpringBootTest
@AutoConfigureMockMvc
class CodeRunControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private ProblemRepository problemRepository;

    @Autowired
    private ProblemDataSeeder problemDataSeeder;

    @Autowired
    private DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JavaExecutionSandbox javaExecutionSandbox;

    private String userToken;
    private Problem testProblem;

    @BeforeEach
    void setUp() throws Exception {
        submissionRepository.deleteAll();
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();

        if (problemRepository.count() == 0) {
            problemDataSeeder.seedInitialProblems();
        }
        testProblem = problemRepository.findAll().get(0);

        userToken = registerAndLogin("Runner User", "runner.user@example.com", "Password123!");
    }

    @AfterEach
    void tearDown() {
        submissionRepository.deleteAll();
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();
    }

    private String registerAndLogin(String name, String email, String password) throws Exception {
        User user = new User(name, email, passwordEncoder.encode(password));
        userRepository.save(user);

        String loginPayload = String.format("""
                {
                    "email": "%s",
                    "password": "%s"
                }
                """, email, password);

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andReturn();

        String responseBody = loginResult.getResponse().getContentAsString();
        return JsonPath.read(responseBody, "$.token");
    }

    @Test
    @DisplayName("POST /api/code/run: Rejects unauthenticated request with 401/403")
    void runCode_unauthenticated_returnsUnauthorized() throws Exception {
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "class Solution {}",
                    "input": "2 7 11 15\\n9"
                }
                """, testProblem.getId());

        mockMvc.perform(post("/api/code/run")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("POST /api/code/run: Rejects request with non-existent problem ID with 404")
    void runCode_nonExistentProblem_returns404() throws Exception {
        String payload = """
                {
                    "problemId": 999999,
                    "language": "JAVA",
                    "sourceCode": "class Solution {}",
                    "input": "2 7 11 15\\n9"
                }
                """;

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("POST /api/code/run: Rejects request with unsupported language with 400")
    void runCode_unsupportedLanguage_returns400() throws Exception {
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "RUBY",
                    "sourceCode": "puts 'hello'",
                    "input": ""
                }
                """, testProblem.getId());

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Unsupported programming language: RUBY"));
    }

    @Test
    @DisplayName("POST /api/code/run: Rejects oversized source code with 400")
    void runCode_oversizedSourceCode_returns400() throws Exception {
        String hugeCode = "class Solution { // " + "X".repeat(70000) + " }";
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "%s",
                    "input": "test"
                }
                """, testProblem.getId(), hugeCode);

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("POST /api/code/run: Rejects oversized input with 400")
    void runCode_oversizedInput_returns400() throws Exception {
        String hugeInput = "Y".repeat(70000);
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "class Solution { public int[] twoSum(int[] n, int t) { return new int[]{0,1}; } }",
                    "input": "%s"
                }
                """, testProblem.getId(), hugeInput);

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("POST /api/code/run: Valid execution returns 200 ACCEPTED, stdout, metrics, and NO Submission created")
    void runCode_validExecution_returnsAcceptedAndNoSubmissionSaved() throws Exception {
        Assumptions.assumeTrue(javaExecutionSandbox.isAvailable(), "Docker daemon must be available for execution tests");

        String code = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        for (int i = 0; i < nums.length; i++) {
                            for (int j = i + 1; j < nums.length; j++) {
                                if (nums[i] + nums[j] == target) return new int[]{i, j};
                            }
                        }
                        return new int[]{};
                    }
                }
                """;

        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "%s",
                    "input": "[2,7,11,15]\\n9"
                }
                """, testProblem.getId(), code.replace("\n", "\\n").replace("\"", "\\\""));

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACCEPTED"))
                .andExpect(jsonPath("$.verdict").value("ACCEPTED"))
                .andExpect(jsonPath("$.executionStatus").value("SUCCEEDED"))
                .andExpect(jsonPath("$.output").value("0 1"))
                .andExpect(jsonPath("$.actualOutput").value("0 1"))
                .andExpect(jsonPath("$.expectedOutput").value("0 1"))
                .andExpect(jsonPath("$.compilerOutput").doesNotExist())
                .andExpect(jsonPath("$.errorMessage").doesNotExist())
                .andExpect(jsonPath("$.executionTimeMs").isNumber())
                .andExpect(jsonPath("$.testResults").doesNotExist());

        // STRICT GUARANTEE: No Submission entity created by Run Code
        assertThat(submissionRepository.count()).isEqualTo(0);
    }

    @Test
    @DisplayName("POST /api/code/run: Compile error returns COMPILE_ERROR with diagnostics and NO Submission created")
    void runCode_compileError_returnsCompileErrorDiagnostics() throws Exception {
        Assumptions.assumeTrue(javaExecutionSandbox.isAvailable(), "Docker daemon must be available for execution tests");

        String brokenCode = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        thisIsNotValidJavaSyntax;
                        return null;
                    }
                }
                """;

        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "%s",
                    "input": "2 7 11 15\\n9"
                }
                """, testProblem.getId(), brokenCode.replace("\n", "\\n").replace("\"", "\\\""));

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("COMPILE_ERROR"))
                .andExpect(jsonPath("$.compilerOutput").exists());

        // Zero submissions created
        assertThat(submissionRepository.count()).isEqualTo(0);
    }

    @Test
    @DisplayName("POST /api/code/run: Runtime error returns RUNTIME_ERROR with diagnostic and NO Submission created")
    void runCode_runtimeError_returnsRuntimeErrorDiagnostic() throws Exception {
        Assumptions.assumeTrue(javaExecutionSandbox.isAvailable(), "Docker daemon must be available for execution tests");

        String throwingCode = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        throw new ArithmeticException("Division by zero simulation");
                    }
                }
                """;

        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "%s",
                    "input": "2 7 11 15\\n9"
                }
                """, testProblem.getId(), throwingCode.replace("\n", "\\n").replace("\"", "\\\""));

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("RUNTIME_ERROR"))
                .andExpect(jsonPath("$.errorMessage").exists());

        // Zero submissions created
        assertThat(submissionRepository.count()).isEqualTo(0);
    }

    @Test
    @DisplayName("POST /api/code/run: Infinite loop triggers TIME_LIMIT_EXCEEDED and NO Submission created")
    void runCode_infiniteLoop_returnsTimeLimitExceeded() throws Exception {
        Assumptions.assumeTrue(javaExecutionSandbox.isAvailable(), "Docker daemon must be available for execution tests");

        String loopCode = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        while (true) {}
                    }
                }
                """;

        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "%s",
                    "input": "2 7 11 15\\n9"
                }
                """, testProblem.getId(), loopCode.replace("\n", "\\n").replace("\"", "\\\""));

        mockMvc.perform(post("/api/code/run")
                        .header("Authorization", "Bearer " + userToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("TIME_LIMIT_EXCEEDED"));

        // Zero submissions created
        assertThat(submissionRepository.count()).isEqualTo(0);
    }
}
