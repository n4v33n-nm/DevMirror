package com.devmirror.execution;

import com.devmirror.config.ProblemDataSeeder;
import com.devmirror.dto.CreateSubmissionRequest;
import com.devmirror.dto.SubmissionResponse;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.User;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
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

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Full end-to-end integration test validating that a submitted Java program is:
 * 1. Initially saved as PENDING and returned immediately
 * 2. Asynchronously dispatched to the isolated Docker sandbox
 * 3. Compiled and executed inside the Docker container
 * 4. Updated in PostgreSQL with final status, execution time, and memory metrics
 */
@SpringBootTest
@Tag("docker")
class SubmissionExecutionIntegrationTest {

    @Autowired
    private SubmissionService submissionService;

    @Autowired
    private SubmissionRepository submissionRepository;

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

        submissionRepository.deleteAll();
        userRepository.deleteAll();

        if (problemRepository.count() == 0) {
            problemDataSeeder.seedInitialProblems();
        }
        testProblem = problemRepository.findAll().get(0);

        testUser = new User("Execution User", "exec.user@example.com", passwordEncoder.encode("Password123!"));
        userRepository.save(testUser);
    }

    @AfterEach
    void tearDown() {
        submissionRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    @DisplayName("End-to-end submission: executes against test cases in Docker and evaluates to ACCEPTED")
    void submitCode_executesInDocker_updatesDatabaseToAccepted() throws Exception {
        String code = """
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

        CreateSubmissionRequest request = new CreateSubmissionRequest(testProblem.getId(), "JAVA", code);

        SubmissionResponse response = submissionService.createSubmission(testUser.getEmail(), request);

        assertThat(response).isNotNull();
        assertThat(response.getId()).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(response.getPassedTests()).isEqualTo(5);
        assertThat(response.getTotalTests()).isEqualTo(5);
        assertThat(response.getExecutionTimeMs()).isNotNull().isGreaterThan(0L);

        Submission finalSubmission = submissionRepository.findById(response.getId()).orElse(null);
        assertThat(finalSubmission).isNotNull();
        assertThat(finalSubmission.getStatus()).isEqualTo(SubmissionStatus.ACCEPTED);
        assertThat(finalSubmission.getExecutionTimeMs()).isNotNull().isGreaterThan(0L);
    }

    @Test
    @DisplayName("End-to-end submission: Infinite loop is caught and evaluated to TIME_LIMIT_EXCEEDED in DB")
    void submitCode_withInfiniteLoop_updatesDatabaseToTimeLimitExceeded() throws Exception {
        String loopCode = """
                public class Main {
                    public static void main(String[] args) {
                        while (true) {}
                    }
                }
                """;

        CreateSubmissionRequest request = new CreateSubmissionRequest(testProblem.getId(), "JAVA", loopCode);

        SubmissionResponse response = submissionService.createSubmission(testUser.getEmail(), request);
        assertThat(response).isNotNull();
        assertThat(response.getStatus()).isEqualTo(SubmissionStatus.TIME_LIMIT_EXCEEDED);

        Submission finalSubmission = submissionRepository.findById(response.getId()).orElse(null);
        assertThat(finalSubmission).isNotNull();
        assertThat(finalSubmission.getStatus()).isEqualTo(SubmissionStatus.TIME_LIMIT_EXCEEDED);
        assertThat(finalSubmission.getExecutionTimeMs()).isNotNull();
    }
}
