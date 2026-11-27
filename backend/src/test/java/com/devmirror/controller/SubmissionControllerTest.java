package com.devmirror.controller;

import com.devmirror.config.ProblemDataSeeder;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.User;
import com.devmirror.repository.DeveloperProfileRepository;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.UserRepository;
import com.devmirror.execution.JavaExecutionSandbox;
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

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Integration tests for the /api/submissions endpoints.
 * Validates submission creation, status tracking, ownership isolation, security, and error conditions.
 */
@SpringBootTest
@AutoConfigureMockMvc
class SubmissionControllerTest {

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

    private String userOneToken;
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

        userOneToken = registerAndLogin("User One", "user.one@example.com", "Password123!");
        registerAndLogin("User Two", "user.two@example.com", "Password123!");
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
    @DisplayName("POST /api/submissions: Authenticated user creates submission and receives evaluation result")
    void createSubmission_asAuthenticatedUser_returns201WithEvaluationResult() throws Exception {
        Assumptions.assumeTrue(javaExecutionSandbox.isAvailable(), "Docker daemon must be available for execution tests");

        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "class Solution { public int[] twoSum(int[] nums, int target) { for (int i = 0; i < nums.length; i++) { for (int j = i + 1; j < nums.length; j++) { if (nums[i] + nums[j] == target) return new int[]{i, j}; } } return new int[]{}; } }"
                }
                """, testProblem.getId());

        mockMvc.perform(post("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.problemId").value(testProblem.getId()))
                .andExpect(jsonPath("$.language").value("JAVA"))
                .andExpect(jsonPath("$.status").value("ACCEPTED"))
                .andExpect(jsonPath("$.passedTests").value(5))
                .andExpect(jsonPath("$.totalTests").value(5))
                .andExpect(jsonPath("$.submittedAt").exists())
                // Ensure sourceCode is NOT exposed in the standard response
                .andExpect(jsonPath("$.sourceCode").doesNotExist());

        List<Submission> allSubmissions = submissionRepository.findAll();
        assertThat(allSubmissions).hasSize(1);
        assertThat(allSubmissions.get(0).getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(allSubmissions.get(0).getUser().getEmail()).isEqualTo("user.one@example.com");
    }


    @Test
    @DisplayName("POST /api/submissions: Missing problemId returns 400 Bad Request")
    void createSubmission_withMissingProblemId_returns400() throws Exception {
        String payload = """
                {
                    "language": "JAVA",
                    "sourceCode": "class Solution {}"
                }
                """;

        mockMvc.perform(post("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("POST /api/submissions: Empty sourceCode returns 400 Bad Request")
    void createSubmission_withEmptySourceCode_returns400() throws Exception {
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "   "
                }
                """, testProblem.getId());

        mockMvc.perform(post("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("POST /api/submissions: Unsupported language returns 400 Bad Request")
    void createSubmission_withUnsupportedLanguage_returns400() throws Exception {
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "RUBY",
                    "sourceCode": "puts 'hello'"
                }
                """, testProblem.getId());

        mockMvc.perform(post("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Unsupported programming language: RUBY"));
    }

    @Test
    @DisplayName("POST /api/submissions: Non-existent problemId returns 404 Not Found")
    void createSubmission_withNonExistentProblem_returns404() throws Exception {
        String payload = """
                {
                    "problemId": 999999,
                    "language": "JAVA",
                    "sourceCode": "class Solution {}"
                }
                """;

        mockMvc.perform(post("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("POST /api/submissions: Unauthenticated request returns 401 Unauthorized")
    void createSubmission_unauthenticated_returns401() throws Exception {
        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "class Solution {}"
                }
                """, testProblem.getId());

        mockMvc.perform(post("/api/submissions")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/submissions: Returns only submissions belonging to the authenticated user")
    void getUserSubmissions_returnsOnlyAuthenticatedUserSubmissions() throws Exception {
        User userOne = userRepository.findByEmail("user.one@example.com").orElseThrow();
        User userTwo = userRepository.findByEmail("user.two@example.com").orElseThrow();

        submissionRepository.save(new Submission(userOne, testProblem, "JAVA", "code 1"));
        submissionRepository.save(new Submission(userOne, testProblem, "JAVA", "code 2"));
        submissionRepository.save(new Submission(userTwo, testProblem, "JAVA", "code 3"));

        mockMvc.perform(get("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].language").value("JAVA"))
                .andExpect(jsonPath("$[0].status").value("PENDING"))
                .andExpect(jsonPath("$[0].sourceCode").doesNotExist());
    }

    @Test
    @DisplayName("GET /api/submissions: Unauthenticated request returns 401 Unauthorized")
    void getUserSubmissions_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/submissions"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/submissions/{id}: User can retrieve their own submission")
    void getSubmissionById_forOwnSubmission_returns200OK() throws Exception {
        User userOne = userRepository.findByEmail("user.one@example.com").orElseThrow();
        Submission submission = submissionRepository.save(new Submission(userOne, testProblem, "JAVA", "code 1"));

        mockMvc.perform(get("/api/submissions/" + submission.getId())
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(submission.getId()))
                .andExpect(jsonPath("$.problemId").value(testProblem.getId()))
                .andExpect(jsonPath("$.language").value("JAVA"))
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.sourceCode").doesNotExist());
    }

    @Test
    @DisplayName("GET /api/submissions/{id}: Accessing another user's submission returns 403 Forbidden")
    void getSubmissionById_forAnotherUserSubmission_returns403Forbidden() throws Exception {
        User userTwo = userRepository.findByEmail("user.two@example.com").orElseThrow();
        Submission userTwoSubmission = submissionRepository.save(new Submission(userTwo, testProblem, "JAVA", "code 2"));

        mockMvc.perform(get("/api/submissions/" + userTwoSubmission.getId())
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status").value(403))
                .andExpect(jsonPath("$.error").value("Forbidden"));
    }

    @Test
    @DisplayName("GET /api/submissions/{id}: Non-existent submission returns 404 Not Found")
    void getSubmissionById_forNonExistentId_returns404NotFound() throws Exception {
        mockMvc.perform(get("/api/submissions/999999")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("GET /api/submissions/{id}: Unauthenticated request returns 401 Unauthorized")
    void getSubmissionById_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/submissions/1"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }
}
