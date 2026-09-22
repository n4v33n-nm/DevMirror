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

import java.util.List;

import static org.hamcrest.Matchers.greaterThan;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProgressControllerTest {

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
    @DisplayName("GET /api/progress: Unauthenticated request returns 401 Unauthorized")
    void getProgress_unauthenticated_returns401() throws Exception {
        mockMvc.perform(get("/api/progress"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("GET /api/progress: Returns 0 solved when user has no accepted submissions")
    void getProgress_initialState_returnsZeroSolved() throws Exception {
        mockMvc.perform(get("/api/progress")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalSolved").value(0))
                .andExpect(jsonPath("$.totalProblems").value(greaterThan(0)))
                .andExpect(jsonPath("$.acceptanceRate").value(0.0))
                .andExpect(jsonPath("$.totalSubmissions").value(0))
                .andExpect(jsonPath("$.acceptedSubmissions").value(0))
                .andExpect(jsonPath("$.categoryProgress").isArray());
    }

    @Test
    @DisplayName("GET /api/progress: Accurately reflects accepted and wrong submissions")
    void getProgress_withSubmissions_computesAccurateStats() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        Problem p1 = problems.get(0); // Two Sum (EASY, ARRAY)
        Problem p2 = problems.get(1); // Valid Parentheses (EASY, STACK)

        // User One: 1 ACCEPTED for p1, 1 WRONG_ANSWER for p2 (total 2 subs, 1 accepted -> 50% acceptance)
        Submission s1 = new Submission(userOne, p1, "JAVA", "code 1");
        s1.setStatus(SubmissionStatus.ACCEPTED);
        submissionRepository.save(s1);

        Submission s2 = new Submission(userOne, p2, "JAVA", "code 2");
        s2.setStatus(SubmissionStatus.WRONG_ANSWER);
        submissionRepository.save(s2);

        mockMvc.perform(get("/api/progress")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalSolved").value(1))
                .andExpect(jsonPath("$.totalSubmissions").value(2))
                .andExpect(jsonPath("$.acceptedSubmissions").value(1))
                .andExpect(jsonPath("$.acceptanceRate").value(50.0))
                .andExpect(jsonPath("$.easySolved").value(1))
                .andExpect(jsonPath("$.recentSubmissions", hasSize(2)))
                .andExpect(jsonPath("$.recentSolvedProblems", hasSize(1)))
                .andExpect(jsonPath("$.recentSolvedProblems[0]").value(p1.getTitle()));
    }

    @Test
    @DisplayName("GET /api/progress: Strict user data isolation (User Two cannot see User One's progress)")
    void getProgress_userIsolation_doesNotLeakData() throws Exception {
        List<Problem> problems = problemRepository.findAll();
        Problem p1 = problems.get(0);

        // User One solves p1
        Submission s1 = new Submission(userOne, p1, "JAVA", "code 1");
        s1.setStatus(SubmissionStatus.ACCEPTED);
        submissionRepository.save(s1);

        // User Two has 0 submissions
        mockMvc.perform(get("/api/progress")
                        .header("Authorization", "Bearer " + userTwoToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalSolved").value(0))
                .andExpect(jsonPath("$.totalSubmissions").value(0))
                .andExpect(jsonPath("$.acceptedSubmissions").value(0))
                .andExpect(jsonPath("$.acceptanceRate").value(0.0))
                .andExpect(jsonPath("$.recentSubmissions", hasSize(0)))
                .andExpect(jsonPath("$.recentSolvedProblems", hasSize(0)));
    }
}
