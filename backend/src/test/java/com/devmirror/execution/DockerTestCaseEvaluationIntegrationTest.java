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
        // Early termination stops after first failure
        assertThat(response.getTestResults()).hasSize(1);
        assertThat(response.getTestResults().get(0).getStatus()).isEqualTo(TestCaseResultStatus.WRONG_ANSWER);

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
}
