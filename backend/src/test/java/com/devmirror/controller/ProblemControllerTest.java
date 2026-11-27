package com.devmirror.controller;

import com.devmirror.config.ProblemDataSeeder;
import com.devmirror.entity.Problem;
import com.devmirror.entity.User;
import com.devmirror.repository.DeveloperProfileRepository;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.UserRepository;
import com.jayway.jsonpath.JsonPath;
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
 * Integration tests for the protected /api/problems REST endpoints.
 * Validates problem discovery, ID lookup, difficulty/category filtering, security, and error responses.
 */
@SpringBootTest
@AutoConfigureMockMvc
class ProblemControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProblemRepository problemRepository;

    @Autowired
    private ProblemDataSeeder problemDataSeeder;

    @Autowired
    private DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private String validJwtToken;
    private User testUser;

    @BeforeEach
    void setUp() throws Exception {
        submissionRepository.deleteAll();
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();

        // Ensure the baseline problem dataset is seeded
        if (problemRepository.count() == 0) {
            problemDataSeeder.seedInitialProblems();
        }

        validJwtToken = obtainTestJwtToken();
    }

    private String obtainTestJwtToken() throws Exception {
        testUser = new User("Test Dev", "test.problems@example.com", passwordEncoder.encode("Password123!"));
        testUser = userRepository.save(testUser);

        String loginPayload = """
                {
                    "email": "test.problems@example.com",
                    "password": "Password123!"
                }
                """;

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andReturn();

        String responseBody = loginResult.getResponse().getContentAsString();
        return JsonPath.read(responseBody, "$.token");
    }

    @Test
    @DisplayName("GET /api/problems: Authenticated user can retrieve all 100 problems")
    void getAllProblems_asAuthenticatedUser_returnsProblemList() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(100)))
                .andExpect(jsonPath("$[0].id").exists())
                .andExpect(jsonPath("$[0].title").exists())
                .andExpect(jsonPath("$[0].description").exists())
                .andExpect(jsonPath("$[0].difficulty").exists())
                .andExpect(jsonPath("$[0].category").exists())
                .andExpect(jsonPath("$[0].supportedLanguage").value("Java"))
                .andExpect(jsonPath("$[0].starterCode").exists())
                .andExpect(jsonPath("$[0].createdAt").exists());
    }

    @Test
    @DisplayName("GET /api/problems/{id}: Authenticated user can retrieve single problem by ID")
    void getProblemById_withValidId_returnsProblemDetails() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        assertThat(problems).isNotEmpty();
        Problem target = problems.stream()
                .filter(p -> "Two Sum".equals(p.getTitle()))
                .findFirst()
                .orElse(problems.get(0));

        mockMvc.perform(get("/api/problems/" + target.getId())
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(target.getId()))
                .andExpect(jsonPath("$.title").value("Two Sum"))
                .andExpect(jsonPath("$.difficulty").value("EASY"))
                .andExpect(jsonPath("$.category").value("ARRAY"))
                .andExpect(jsonPath("$.supportedLanguage").value("Java"))
                .andExpect(jsonPath("$.starterCode").isNotEmpty())
                .andExpect(jsonPath("$.constraints").isNotEmpty());
    }

    @Test
    @DisplayName("GET /api/problems/{id}: Non-existent ID returns 404 Not Found")
    void getProblemById_withNonExistentId_returns404() throws Exception {
        mockMvc.perform(get("/api/problems/999999")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("GET /api/problems: Unauthenticated request is rejected with 401 Unauthorized")
    void getProblems_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/problems"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/problems/{id}: Unauthenticated request is rejected with 401 Unauthorized")
    void getProblemById_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/problems/1"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/problems?difficulty=EASY: Returns only EASY problems")
    void getProblems_withDifficultyFilterEasy_returnsEasyProblemsOnly() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("difficulty", "EASY")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(36)))
                .andExpect(jsonPath("$[0].difficulty").value("EASY"));
    }

    @Test
    @DisplayName("GET /api/problems?difficulty=MEDIUM: Returns only MEDIUM problems")
    void getProblems_withDifficultyFilterMedium_returnsMediumProblemsOnly() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("difficulty", "MEDIUM")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(59)))
                .andExpect(jsonPath("$[0].difficulty").value("MEDIUM"));
    }

    @Test
    @DisplayName("GET /api/problems?difficulty=HARD: Returns only HARD problems")
    void getProblems_withDifficultyFilterHard_returnsHardProblemsOnly() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("difficulty", "HARD")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)))
                .andExpect(jsonPath("$[0].difficulty").value("HARD"));
    }

    @Test
    @DisplayName("GET /api/problems?category=STACK: Returns only STACK problems")
    void getProblems_withCategoryFilterStack_returnsStackProblemsOnly() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("category", "STACK")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(8)))
                .andExpect(jsonPath("$[0].category").value("STACK"));
    }

    @Test
    @DisplayName("GET /api/problems?difficulty=EASY&category=SEARCHING: Combined filtering returns matching problems")
    void getProblems_withBothDifficultyAndCategory_returnsMatchingProblem() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("difficulty", "EASY")
                        .param("category", "SEARCHING")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)))
                .andExpect(jsonPath("$[0].difficulty").value("EASY"))
                .andExpect(jsonPath("$[0].category").value("SEARCHING"));
    }

    @Test
    @DisplayName("GET /api/problems?difficulty=HARD&category=ARRAY: Non-matching filter returns empty list")
    void getProblems_withNoMatchingFilter_returnsEmptyList() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("difficulty", "HARD")
                        .param("category", "ARRAY")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    @DisplayName("GET /api/problems?difficulty=UNKNOWN: Invalid difficulty returns 400 Bad Request")
    void getProblems_withInvalidDifficulty_returns400() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("difficulty", "UNKNOWN_DIFFICULTY")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Bad Request"))
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("GET /api/problems?category=INVALID_CAT: Invalid category returns 400 Bad Request")
    void getProblems_withInvalidCategory_returns400() throws Exception {
        mockMvc.perform(get("/api/problems")
                        .param("category", "INVALID_CAT")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Bad Request"))
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("GET /api/problems/{id}/testcases: Authenticated user retrieves public test cases")
    void getProblemTestCases_withValidId_returnsPublicTestCases() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        assertThat(problems).isNotEmpty();
        Problem target = problems.get(0);

        mockMvc.perform(get("/api/problems/" + target.getId() + "/testcases")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[0].id").exists())
                .andExpect(jsonPath("$[0].problemId").value(target.getId()))
                .andExpect(jsonPath("$[0].input").exists())
                .andExpect(jsonPath("$[0].expectedOutput").exists())
                .andExpect(jsonPath("$[0].hidden").value(false));
    }

    @Test
    @DisplayName("GET /api/problems/{id}/testcases: Non-existent problem returns 404 Not Found")
    void getProblemTestCases_withNonExistentId_returns404() throws Exception {
        mockMvc.perform(get("/api/problems/999999/testcases")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("GET /api/problems/{id}/testcases: Unauthenticated request returns 401 Unauthorized")
    void getProblemTestCases_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/problems/1/testcases"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/problems: Populates solved status based on user's accepted submissions")
    void getProblems_withAcceptedSubmission_reflectsSolvedStatus() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        Problem targetProblem = problems.get(0);

        // Initially solved is false
        mockMvc.perform(get("/api/problems")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].solved").value(false));

        // Create accepted submission
        com.devmirror.entity.Submission sub = new com.devmirror.entity.Submission(testUser, targetProblem, "JAVA", "code");
        sub.setStatus(com.devmirror.entity.SubmissionStatus.ACCEPTED);
        submissionRepository.save(sub);

        // Now targetProblem is solved: true
        mockMvc.perform(get("/api/problems")
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].solved").value(true));

        mockMvc.perform(get("/api/problems/" + targetProblem.getId())
                        .header("Authorization", "Bearer " + validJwtToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.solved").value(true));
    }

    @Test
    @DisplayName("ProblemDataSeeder: Idempotent seeding preserves exactly 100 problems without duplication")
    void problemDataSeeder_isIdempotent() {
        long initialProblemCount = problemRepository.count();
        assertThat(initialProblemCount).isEqualTo(100);

        // Run seeder multiple times
        problemDataSeeder.seedInitialProblems();
        problemDataSeeder.seedTestCases();
        problemDataSeeder.run();

        assertThat(problemRepository.count()).isEqualTo(100);
        assertThat(developerProfileRepository.count()).isEqualTo(0);
    }
}


