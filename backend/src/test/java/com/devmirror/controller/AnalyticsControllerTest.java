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
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.AfterEach;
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

import java.time.LocalDateTime;
import java.util.List;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AnalyticsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProblemRepository problemRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private ProblemDataSeeder problemDataSeeder;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private String userOneToken;
    private String userTwoToken;
    private User userOne;
    private User userTwo;

    @BeforeEach
    void setUp() throws Exception {
        submissionRepository.deleteAll();
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();

        if (problemRepository.count() == 0) {
            problemDataSeeder.seedInitialProblems();
        }

        userOne = new User("Alice Developer", "alice@example.com", passwordEncoder.encode("Password123!"));
        userOne = userRepository.save(userOne);
        userOneToken = loginAndGetToken("alice@example.com", "Password123!");

        userTwo = new User("Bob Developer", "bob@example.com", passwordEncoder.encode("Password123!"));
        userTwo = userRepository.save(userTwo);
        userTwoToken = loginAndGetToken("bob@example.com", "Password123!");
    }

    @AfterEach
    void tearDown() {
        submissionRepository.deleteAll();
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();
    }

    private String loginAndGetToken(String email, String password) throws Exception {
        String payload = String.format("""
                {
                    "email": "%s",
                    "password": "%s"
                }
                """, email, password);

        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isOk())
                .andReturn();

        return JsonPath.read(result.getResponse().getContentAsString(), "$.token");
    }

    @Test
    @DisplayName("GET /api/analytics: Unauthenticated request returns 401 Unauthorized")
    void getAnalytics_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/analytics"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/v1/analytics"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("GET /api/analytics: New user with zero submissions returns clean structured analytics")
    void getAnalytics_zeroSubmissions_returnsZeroMetrics() throws Exception {
        mockMvc.perform(get("/api/analytics")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.overall.totalSubmissions").value(0))
                .andExpect(jsonPath("$.overall.totalProblemsAttempted").value(0))
                .andExpect(jsonPath("$.overall.totalProblemsSolved").value(0))
                .andExpect(jsonPath("$.overall.acceptanceRate").value(0.0))
                .andExpect(jsonPath("$.overall.averageAttemptsPerSolvedProblem").value(0.0))
                .andExpect(jsonPath("$.overall.averageExecutionTimeMs").value(0.0))
                .andExpect(jsonPath("$.overall.averageMemoryUsedKb").value(0.0))
                .andExpect(jsonPath("$.difficulty", hasSize(3)))
                .andExpect(jsonPath("$.categories").isArray())
                .andExpect(jsonPath("$.submissionOutcomes", hasSize(6)))
                .andExpect(jsonPath("$.activity.submissionsToday").value(0))
                .andExpect(jsonPath("$.activity.problemsSolvedToday").value(0))
                .andExpect(jsonPath("$.streak.currentStreak").value(0))
                .andExpect(jsonPath("$.streak.longestStreak").value(0))
                .andExpect(jsonPath("$.weeklyActivity", hasSize(7)));
    }

    @Test
    @DisplayName("GET /api/analytics: Returns accurate metrics for active developer")
    void getAnalytics_withSubmissions_computesAccurateMetrics() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        Problem p1 = problems.get(0); // Two Sum (EASY)
        Problem p2 = problems.get(1); // Valid Parentheses (EASY)

        // Submission 1: ACCEPTED for p1
        Submission s1 = new Submission(userOne, p1, "JAVA", "code 1", SubmissionStatus.ACCEPTED, 50L, 12000L);
        s1.setSubmittedAt(LocalDateTime.now());
        submissionRepository.save(s1);

        // Submission 2: WRONG_ANSWER for p2
        Submission s2 = new Submission(userOne, p2, "JAVA", "code 2", SubmissionStatus.WRONG_ANSWER, 40L, 10000L);
        s2.setSubmittedAt(LocalDateTime.now());
        submissionRepository.save(s2);

        mockMvc.perform(get("/api/analytics")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.overall.totalSubmissions").value(2))
                .andExpect(jsonPath("$.overall.totalProblemsAttempted").value(2))
                .andExpect(jsonPath("$.overall.totalProblemsSolved").value(1))
                .andExpect(jsonPath("$.overall.acceptanceRate").value(50.0))
                .andExpect(jsonPath("$.overall.averageAttemptsPerSolvedProblem").value(1.0))
                .andExpect(jsonPath("$.overall.averageExecutionTimeMs").value(50.0))
                .andExpect(jsonPath("$.overall.averageMemoryUsedKb").value(12000.0))
                .andExpect(jsonPath("$.streak.currentStreak").value(1))
                .andExpect(jsonPath("$.streak.longestStreak").value(1))
                .andExpect(jsonPath("$.activity.submissionsToday").value(2))
                .andExpect(jsonPath("$.activity.problemsSolvedToday").value(1));
    }

    @Test
    @DisplayName("GET /api/analytics: User data isolation enforced (User Two never sees User One's data)")
    void getAnalytics_dataIsolation_userTwoSeesOwnDataOnly() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        Problem p1 = problems.get(0);

        // User One solves problem 1
        Submission s1 = new Submission(userOne, p1, "JAVA", "code 1", SubmissionStatus.ACCEPTED, 30L, 11000L);
        s1.setSubmittedAt(LocalDateTime.now());
        submissionRepository.save(s1);

        // User Two makes request
        mockMvc.perform(get("/api/analytics")
                        .header("Authorization", "Bearer " + userTwoToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.overall.totalSubmissions").value(0))
                .andExpect(jsonPath("$.overall.totalProblemsSolved").value(0))
                .andExpect(jsonPath("$.overall.totalProblemsAttempted").value(0))
                .andExpect(jsonPath("$.streak.currentStreak").value(0));
    }

    @Test
    @DisplayName("GET /api/analytics: Query param ?userId is ignored and does not bypass authorization")
    void getAnalytics_userIdQueryParamIgnored() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        Problem p1 = problems.get(0);

        // User One has an accepted submission
        Submission s1 = new Submission(userOne, p1, "JAVA", "code 1", SubmissionStatus.ACCEPTED, 30L, 11000L);
        s1.setSubmittedAt(LocalDateTime.now());
        submissionRepository.save(s1);

        // User Two tries to pass userId of User One
        mockMvc.perform(get("/api/analytics?userId=" + userOne.getId())
                        .header("Authorization", "Bearer " + userTwoToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.overall.totalSubmissions").value(0))
                .andExpect(jsonPath("$.overall.totalProblemsSolved").value(0));
    }
}
