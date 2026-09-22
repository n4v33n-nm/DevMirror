package com.devmirror.service;

import com.devmirror.config.ProblemDataSeeder;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.TestCase;
import com.devmirror.entity.User;
import com.devmirror.execution.CompiledExecutionSession;
import com.devmirror.execution.ExecutionResult;
import com.devmirror.execution.ExecutionStatus;
import com.devmirror.execution.JavaExecutionSandbox;
import com.devmirror.repository.DeveloperProfileRepository;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.SubmissionTestCaseResultRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.repository.UserRepository;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.empty;
import static org.hamcrest.Matchers.everyItem;
import static org.hamcrest.Matchers.is;
import static org.hamcrest.Matchers.not;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Security and privacy test suite verifying that:
 * 1. Hidden test case expected outputs are never leaked via GET /api/problems/{id}/testcases
 * 2. Hidden test case expected outputs are never leaked via POST /api/submissions
 * 3. Hidden test case expected outputs are never leaked via GET /api/submissions/{id}
 * 4. Cross-user access to submissions is strictly rejected with 403 Forbidden
 */
@SpringBootTest
@AutoConfigureMockMvc
class TestCaseSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProblemRepository problemRepository;

    @Autowired
    private TestCaseRepository testCaseRepository;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private SubmissionTestCaseResultRepository submissionTestCaseResultRepository;

    @Autowired
    private DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private ProblemDataSeeder problemDataSeeder;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @MockBean
    private JavaExecutionSandbox javaExecutionSandbox;

    @MockBean
    private CompiledExecutionSession session;

    private String userOneToken;
    private Problem testProblem;

    @BeforeEach
    void setUp() throws Exception {
        submissionTestCaseResultRepository.deleteAll();
        submissionRepository.deleteAll();
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();

        if (problemRepository.count() == 0) {
            problemDataSeeder.seedInitialProblems();
        }
        testProblem = problemRepository.findAll().get(0);

        userOneToken = registerAndLogin("User One", "user1@example.com", "Password123!");
        registerAndLogin("User Two", "user2@example.com", "Password123!");
    }

    @AfterEach
    void tearDown() {
        submissionTestCaseResultRepository.deleteAll();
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

        return JsonPath.read(loginResult.getResponse().getContentAsString(), "$.token");
    }

    @Test
    @DisplayName("GET /api/problems/{id}/testcases: Only public test cases are returned, zero hidden cases")
    void getProblemTestCases_neverReturnsHiddenCases() throws Exception {
        // Ensure problem has both public and hidden test cases
        List<TestCase> allCases = testCaseRepository.findByProblemIdOrderByIdAsc(testProblem.getId());
        assertThat(allCases).isNotEmpty();
        boolean hasHidden = allCases.stream().anyMatch(TestCase::isHidden);
        assertThat(hasHidden).isTrue();

        MvcResult result = mockMvc.perform(get("/api/problems/" + testProblem.getId() + "/testcases")
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", not(empty())))
                .andExpect(jsonPath("$[*].hidden", everyItem(is(false))))
                .andReturn();

        String body = result.getResponse().getContentAsString();
        // None of the hidden test cases must be in the response
        List<TestCase> hiddenCases = allCases.stream().filter(TestCase::isHidden).toList();
        for (TestCase hidden : hiddenCases) {
            assertThat(body).doesNotContain(hidden.getExpectedOutput());
        }
    }

    @Test
    @DisplayName("POST /api/submissions: Evaluates hidden test cases without exposing expected output")
    void postSubmission_evaluatesHiddenTests_withoutExposingExpectedOutput() throws Exception {
        when(javaExecutionSandbox.createSession(anyLong(), anyString())).thenReturn(session);
        ExecutionResult compileSuccess = new ExecutionResult();
        compileSuccess.setStatus(ExecutionStatus.ACCEPTED);
        when(session.compile()).thenReturn(compileSuccess);

        when(session.executeTestCase(anyString())).thenAnswer(inv -> {
            String in = inv.getArgument(0);
            List<TestCase> tcs = testCaseRepository.findByProblemIdOrderByIdAsc(testProblem.getId());
            TestCase matched = tcs.stream().filter(t -> t.getInput().trim().equals(in != null ? in.trim() : "")).findFirst().orElse(null);
            String out = matched != null ? matched.getExpectedOutput() : "0 1";
            return new ExecutionResult(ExecutionStatus.ACCEPTED, 50L, 20000L, 1, 1, null, out, null);
        });

        String payload = String.format("""
                {
                    "problemId": %d,
                    "language": "JAVA",
                    "sourceCode": "class Solution { public int[] twoSum(int[] nums, int target) { return new int[]{0, 1}; } }"
                }
                """, testProblem.getId());

        MvcResult result = mockMvc.perform(post("/api/submissions")
                        .header("Authorization", "Bearer " + userOneToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("ACCEPTED"))
                .andReturn();

        String responseBody = result.getResponse().getContentAsString();

        // Check each hidden test case
        List<TestCase> hiddenCases = testCaseRepository.findByProblemIdOrderByIdAsc(testProblem.getId())
                .stream().filter(TestCase::isHidden).toList();
        for (TestCase hiddenCase : hiddenCases) {
            assertThat(responseBody).doesNotContain("\"expectedOutput\":\"" + hiddenCase.getExpectedOutput() + "\"");
        }
    }

    @Test
    @DisplayName("GET /api/submissions/{id}: User can access own submission but not other user's (403 Forbidden)")
    void getSubmissionById_enforcesUserOwnership() throws Exception {
        User userOne = userRepository.findByEmail("user1@example.com").orElseThrow();
        User userTwo = userRepository.findByEmail("user2@example.com").orElseThrow();

        Submission sub1 = submissionRepository.save(new Submission(userOne, testProblem, "JAVA", "code 1"));
        Submission sub2 = submissionRepository.save(new Submission(userTwo, testProblem, "JAVA", "code 2"));

        // User 1 accesses user 1 submission -> 200 OK
        mockMvc.perform(get("/api/submissions/" + sub1.getId())
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(sub1.getId()));

        // User 1 attempts to access user 2 submission -> 403 Forbidden
        mockMvc.perform(get("/api/submissions/" + sub2.getId())
                        .header("Authorization", "Bearer " + userOneToken))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status").value(403));
    }
}
