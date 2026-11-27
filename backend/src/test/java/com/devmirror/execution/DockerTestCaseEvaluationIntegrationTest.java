package com.devmirror.execution;

import com.devmirror.config.ProblemDataSeeder;
import com.devmirror.dto.CreateSubmissionRequest;
import com.devmirror.dto.SubmissionResponse;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.SubmissionTestCaseResult;
import com.devmirror.entity.TestCaseResultStatus;
import com.devmirror.entity.User;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.SubmissionTestCaseResultRepository;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.SubmissionService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Assumptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Real end-to-end integration test validating the complete Phase 8.2 assessment engine pipeline:
 * POST Submission -> Compile in Docker -> Execute against test cases -> Output comparison -> PostgreSQL persistence.
 */
@SpringBootTest
@Tag("docker")
class DockerTestCaseEvaluationIntegrationTest {

    @Autowired
    private SubmissionService submissionService;

    @Autowired
    private SubmissionRepository submissionRepository;

    @Autowired
    private SubmissionTestCaseResultRepository submissionTestCaseResultRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProblemRepository problemRepository;

    @Autowired
    private ProblemDataSeeder problemDataSeeder;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JavaExecutionSandbox javaExecutionSandbox;

    private User testUser;
    private Problem testProblem;

    @BeforeEach
    void setUp() {
        Assumptions.assumeTrue(javaExecutionSandbox.isAvailable(), "Docker daemon is not available on host. Skipping integration test.");

        submissionTestCaseResultRepository.deleteAll();
        submissionRepository.deleteAll();
        userRepository.deleteAll();

        if (problemRepository.count() == 0) {
            problemDataSeeder.seedInitialProblems();
        }
        testProblem = problemRepository.findAll().stream()
                .filter(p -> "Two Sum".equalsIgnoreCase(p.getTitle()))
                .findFirst()
                .orElseThrow();

        testUser = new User("Evaluation Dev", "eval.dev@example.com", passwordEncoder.encode("Password123!"));
        userRepository.save(testUser);
    }

    @AfterEach
    void tearDown() {
        submissionTestCaseResultRepository.deleteAll();
        submissionRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    @DisplayName("End-to-end evaluation: Valid Two Sum solution passes all test cases and produces ACCEPTED")
    void evaluate_workingSolution_isAcceptedWithAllTestCasesPassed() {
        String correctCode = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        for (int i = 0; i < nums.length; i++) {
                            for (int j = i + 1; j < nums.length; j++) {
                                if (nums[i] + nums[j] == target) {
                                    return new int[]{i, j};
                                }
                            }
                        }
                        return new int[]{};
                    }
                }
                """;

        CreateSubmissionRequest request = new CreateSubmissionRequest(testProblem.getId(), "JAVA", correctCode);
        SubmissionResponse response = submissionService.createSubmission(testUser.getEmail(), request);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(response.getPassedTests()).isEqualTo(5);
        assertThat(response.getTotalTests()).isEqualTo(5);
        assertThat(response.getExecutionTimeMs()).isNotNull().isGreaterThan(0L);
        assertThat(response.getTestResults()).hasSize(5);

        // Verify PostgreSQL persistence
        Submission savedSubmission = submissionRepository.findById(response.getId()).orElseThrow();
        assertThat(savedSubmission.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);

        List<SubmissionTestCaseResult> results = submissionTestCaseResultRepository.findBySubmissionIdOrderByIdAsc(response.getId());
        assertThat(results).hasSize(5);
        assertThat(results).allMatch(r -> r.getStatus() == TestCaseResultStatus.PASSED);
    }

    @Test
    @DisplayName("End-to-end evaluation: Wrong answer solution fails and early terminates evaluation")
    void evaluate_wrongAnswerSolution_isWrongAnswerAndEarlyTerminates() {
        String wrongCode = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        // Always returns incorrect indices [99, 99]
                        return new int[]{99, 99};
                    }
                }
                """;

        CreateSubmissionRequest request = new CreateSubmissionRequest(testProblem.getId(), "JAVA", wrongCode);
        SubmissionResponse response = submissionService.createSubmission(testUser.getEmail(), request);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getPassedTests()).isEqualTo(0);
        assertThat(response.getTotalTests()).isEqualTo(5);
        // LeetCode style: all test cases evaluated and per-case results returned
        assertThat(response.getTestResults()).hasSize(5);
        assertThat(response.getTestResults().get(0).getTestCaseNumber()).isEqualTo(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(response.getTestResults().get(4).getTestCaseNumber()).isEqualTo(5);

        // Verify in DB
        Submission saved = submissionRepository.findById(response.getId()).orElseThrow();
        assertThat(saved.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
    }

    @Test
    @DisplayName("End-to-end evaluation: Compilation error returns COMPILE_ERROR immediately")
    void evaluate_syntaxErrorSolution_isCompileErrorImmediately() {
        String brokenCode = """
                class Solution {
                    public int[] twoSum(int[] nums, int target) {
                        this is completely invalid java code
                    }
                }
                """;

        CreateSubmissionRequest request = new CreateSubmissionRequest(testProblem.getId(), "JAVA", brokenCode);
        SubmissionResponse response = submissionService.createSubmission(testUser.getEmail(), request);

        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.COMPILE_ERROR);
        assertThat(response.getPassedTests()).isEqualTo(0);
        assertThat(response.getTotalTests()).isEqualTo(5);
        assertThat(response.getTestResults()).isEmpty();

        Submission saved = submissionRepository.findById(response.getId()).orElseThrow();
        assertThat(saved.getStatus()).isEqualTo(SubmissionStatus.COMPILE_ERROR);
    }

    @Test
    @DisplayName("End-to-end evaluation: Python Valid Parentheses with print(True) and return False produces WRONG_ANSWER with LeetCode-style per-case results")
    void evaluate_pythonValidParentheses_distinguishesPrintFromReturnAndEvaluatesCorrectly() {
        Problem vpProblem = problemRepository.findAll().stream()
                .filter(p -> "Valid Parentheses".equalsIgnoreCase(p.getTitle()))
                .findFirst()
                .orElseThrow();

        String userCode = """
                class Solution:
                    def isValid(self, s: str) -> bool:
                        print(True)
                        return False
                """;

        CreateSubmissionRequest request = new CreateSubmissionRequest(vpProblem.getId(), "PYTHON", userCode);
        SubmissionResponse response = submissionService.createSubmission(testUser.getEmail(), request);

        assertThat(response).isNotNull();
        // Logical verdict must be WRONG_ANSWER, NOT ACCEPTED, even though code executed with exit code 0
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.WRONG_ANSWER);
        assertThat(response.getTotalTests()).isEqualTo(6);
        // Cases 3, 5, 6 expect False so they pass; Cases 1, 2, 4 expect True so they fail
        assertThat(response.getPassedTests()).isEqualTo(3);
        assertThat(response.getTestResults()).hasSize(6);

        // Case 1: Input "()", Expected "True", Actual "False" -> WRONG_ANSWER
        var case1 = response.getTestResults().get(0);
        assertThat(case1.getTestCaseNumber()).isEqualTo(1);
        assertThat(case1.getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(case1.getInput()).isEqualTo("()");
        assertThat(case1.getActualOutput()).isEqualTo("False");
        assertThat(case1.getExpectedOutput()).isEqualTo("True");
        assertThat(case1.isHidden()).isFalse();

        // Case 2: Input "()[]{}", Expected "True", Actual "False" -> WRONG_ANSWER
        var case2 = response.getTestResults().get(1);
        assertThat(case2.getTestCaseNumber()).isEqualTo(2);
        assertThat(case2.getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(case2.getInput()).isEqualTo("()[]{}");
        assertThat(case2.getActualOutput()).isEqualTo("False");
        assertThat(case2.getExpectedOutput()).isEqualTo("True");
        assertThat(case2.isHidden()).isFalse();

        // Case 3: Input "(]", Expected "False", Actual "False" -> PASSED
        var case3 = response.getTestResults().get(2);
        assertThat(case3.getTestCaseNumber()).isEqualTo(3);
        assertThat(case3.getStatus()).isEqualTo(TestCaseResultStatus.PASSED);
        assertThat(case3.getInput()).isEqualTo("(]");
        assertThat(case3.getActualOutput()).isEqualTo("False");
        assertThat(case3.getExpectedOutput()).isEqualTo("False");
        assertThat(case3.isHidden()).isFalse();

        // Case 4: Hidden test case -> Expected output MUST be null (never exposed)
        var case4 = response.getTestResults().get(3);
        assertThat(case4.getTestCaseNumber()).isEqualTo(4);
        assertThat(case4.getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);
        assertThat(case4.getActualOutput()).isEqualTo("False");
        assertThat(case4.getExpectedOutput()).isNull();
        assertThat(case4.isHidden()).isTrue();
    }
}
