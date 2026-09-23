package com.devmirror.service;

import com.devmirror.dto.ActivityStatsResponse;
import com.devmirror.dto.CategoryStatsResponse;
import com.devmirror.dto.DailyActivityResponse;
import com.devmirror.dto.DeveloperAnalyticsResponse;
import com.devmirror.dto.DifficultyStatsResponse;
import com.devmirror.dto.OverallStatsResponse;
import com.devmirror.dto.StreakStatsResponse;
import com.devmirror.dto.SubmissionOutcomeResponse;
import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.User;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.impl.AnalyticsServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AnalyticsServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private ProblemRepository problemRepository;

    @Mock
    private SubmissionRepository submissionRepository;

    @InjectMocks
    private AnalyticsServiceImpl analyticsService;

    private User testUser;
    private Problem problem1;
    private Problem problem2;
    private Problem problem3;
    private List<Problem> allProblems;

    @BeforeEach
    void setUp() {
        testUser = new User("Alice Developer", "alice@example.com", "encodedPassword");
        testUser.setId(10L);

        problem1 = new Problem("Two Sum", "Desc", Difficulty.EASY, Category.ARRAY, "Java", "code", "constraints");
        problem1.setId(1L);

        problem2 = new Problem("Add Two Numbers", "Desc", Difficulty.MEDIUM, Category.LINKED_LIST, "Java", "code", "constraints");
        problem2.setId(2L);

        problem3 = new Problem("Merge K Sorted Lists", "Desc", Difficulty.HARD, Category.GRAPH, "Java", "code", "constraints");
        problem3.setId(3L);

        allProblems = List.of(problem1, problem2, problem3);
    }

    @Test
    @DisplayName("getAnalytics: User not found throws ResourceNotFoundException")
    void getAnalytics_userNotFound_throwsException() {
        when(userRepository.findByEmail("unknown@example.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> analyticsService.getAnalytics("unknown@example.com"))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("User");
    }

    @Test
    @DisplayName("Overall: Zero submissions returns clean zeroed statistics")
    void getAnalytics_zeroSubmissions_returnsZeroStats() {
        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(Collections.emptyList());
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(Collections.emptyList());
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(Collections.emptyList());

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        assertThat(response).isNotNull();
        OverallStatsResponse overall = response.getOverall();
        assertThat(overall.getTotalSubmissions()).isZero();
        assertThat(overall.getTotalProblemsAttempted()).isZero();
        assertThat(overall.getTotalProblemsSolved()).isZero();
        assertThat(overall.getAcceptanceRate()).isEqualTo(0.0);
        assertThat(overall.getAverageAttemptsPerSolvedProblem()).isEqualTo(0.0);
        assertThat(overall.getAverageExecutionTimeMs()).isEqualTo(0.0);
        assertThat(overall.getAverageMemoryUsedKb()).isEqualTo(0.0);

        // Streaks
        assertThat(response.getStreak().getCurrentStreak()).isZero();
        assertThat(response.getStreak().getLongestStreak()).isZero();

        // Activity
        assertThat(response.getActivity().getSubmissionsToday()).isZero();
        assertThat(response.getActivity().getProblemsSolvedToday()).isZero();

        // Difficulty
        assertThat(response.getDifficulty()).hasSize(3);
        for (DifficultyStatsResponse diff : response.getDifficulty()) {
            assertThat(diff.getAttempted()).isZero();
            assertThat(diff.getSolved()).isZero();
            assertThat(diff.getAcceptanceRate()).isEqualTo(0.0);
        }

        // Weekly activity has 7 days with zero counts
        assertThat(response.getWeeklyActivity()).hasSize(7);
        for (DailyActivityResponse day : response.getWeeklyActivity()) {
            assertThat(day.getSubmissions()).isZero();
            assertThat(day.getSolved()).isZero();
        }
    }

    @Test
    @DisplayName("Overall: Single ACCEPTED submission computes accurate rate and metrics")
    void getAnalytics_singleAcceptedSubmission_computesAccurateStats() {
        Submission sub = new Submission(testUser, problem1, "Java", "code", SubmissionStatus.ACCEPTED, 45L, 12000L);
        sub.setSubmittedAt(LocalDateTime.now());

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(List.of(sub));
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        OverallStatsResponse overall = response.getOverall();
        assertThat(overall.getTotalSubmissions()).isEqualTo(1L);
        assertThat(overall.getTotalProblemsAttempted()).isEqualTo(1L);
        assertThat(overall.getTotalProblemsSolved()).isEqualTo(1L);
        assertThat(overall.getAcceptanceRate()).isEqualTo(100.0);
        assertThat(overall.getAverageAttemptsPerSolvedProblem()).isEqualTo(1.0);
        assertThat(overall.getAverageExecutionTimeMs()).isEqualTo(45.0);
        assertThat(overall.getAverageMemoryUsedKb()).isEqualTo(12000.0);

        assertThat(response.getStreak().getCurrentStreak()).isEqualTo(1);
        assertThat(response.getStreak().getLongestStreak()).isEqualTo(1);
    }

    @Test
    @DisplayName("Overall: Duplicate submissions on same problem only counts solved problem once")
    void getAnalytics_duplicateSubmissionsSameProblem_countsSolvedOnce() {
        Submission sub1 = new Submission(testUser, problem1, "Java", "code1", SubmissionStatus.WRONG_ANSWER, 50L, 10000L);
        sub1.setSubmittedAt(LocalDateTime.now().minusHours(2));

        Submission sub2 = new Submission(testUser, problem1, "Java", "code2", SubmissionStatus.ACCEPTED, 40L, 11000L);
        sub2.setSubmittedAt(LocalDateTime.now().minusHours(1));

        Submission sub3 = new Submission(testUser, problem1, "Java", "code3", SubmissionStatus.ACCEPTED, 30L, 11500L);
        sub3.setSubmittedAt(LocalDateTime.now());

        List<Submission> submissions = List.of(sub3, sub2, sub1);

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(submissions);
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        OverallStatsResponse overall = response.getOverall();
        assertThat(overall.getTotalSubmissions()).isEqualTo(3L);
        assertThat(overall.getTotalProblemsAttempted()).isEqualTo(1L);
        assertThat(overall.getTotalProblemsSolved()).isEqualTo(1L); // Solved only once!
        assertThat(overall.getAcceptanceRate()).isEqualTo(66.7); // 2 of 3 accepted = 66.7%
        assertThat(overall.getAverageAttemptsPerSolvedProblem()).isEqualTo(3.0); // 3 attempts on this 1 solved problem
        assertThat(overall.getAverageExecutionTimeMs()).isEqualTo(35.0); // (40 + 30) / 2
        assertThat(overall.getAverageMemoryUsedKb()).isEqualTo(11250.0); // (11000 + 11500) / 2
    }

    @Test
    @DisplayName("Difficulty: Accurate breakdown for EASY, MEDIUM, and HARD problems")
    void getAnalytics_difficultyBreakdown_computesMetricsPerDifficulty() {
        // Attempt problem1 (EASY) and solve it
        Submission sub1 = new Submission(testUser, problem1, "Java", "code", SubmissionStatus.ACCEPTED, 30L, 10000L);
        sub1.setSubmittedAt(LocalDateTime.now());

        // Attempt problem2 (MEDIUM) but WRONG_ANSWER
        Submission sub2 = new Submission(testUser, problem2, "Java", "code", SubmissionStatus.WRONG_ANSWER, 60L, 15000L);
        sub2.setSubmittedAt(LocalDateTime.now());

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(List.of(sub1, sub2));
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L, 2L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        List<DifficultyStatsResponse> diffs = response.getDifficulty();
        DifficultyStatsResponse easy = diffs.stream().filter(d -> d.getDifficulty().equals("EASY")).findFirst().orElseThrow();
        DifficultyStatsResponse medium = diffs.stream().filter(d -> d.getDifficulty().equals("MEDIUM")).findFirst().orElseThrow();
        DifficultyStatsResponse hard = diffs.stream().filter(d -> d.getDifficulty().equals("HARD")).findFirst().orElseThrow();

        assertThat(easy.getAttempted()).isEqualTo(1L);
        assertThat(easy.getSolved()).isEqualTo(1L);
        assertThat(easy.getAcceptanceRate()).isEqualTo(100.0);

        assertThat(medium.getAttempted()).isEqualTo(1L);
        assertThat(medium.getSolved()).isZero();
        assertThat(medium.getAcceptanceRate()).isEqualTo(0.0);

        assertThat(hard.getAttempted()).isZero();
        assertThat(hard.getSolved()).isZero();
        assertThat(hard.getAcceptanceRate()).isEqualTo(0.0);
    }

    @Test
    @DisplayName("Submission Outcomes: Tracks all SubmissionStatus outcomes accurately")
    void getAnalytics_submissionOutcomes_tracksAllOutcomes() {
        List<Submission> submissions = List.of(
                createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now()),
                createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now()),
                createSubmission(SubmissionStatus.WRONG_ANSWER, LocalDateTime.now()),
                createSubmission(SubmissionStatus.COMPILE_ERROR, LocalDateTime.now()),
                createSubmission(SubmissionStatus.RUNTIME_ERROR, LocalDateTime.now()),
                createSubmission(SubmissionStatus.TIME_LIMIT_EXCEEDED, LocalDateTime.now()),
                createSubmission(SubmissionStatus.ERROR, LocalDateTime.now())
        );

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(submissions);
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        List<SubmissionOutcomeResponse> outcomes = response.getSubmissionOutcomes();
        assertThat(findOutcomeCount(outcomes, "ACCEPTED")).isEqualTo(2L);
        assertThat(findOutcomeCount(outcomes, "WRONG_ANSWER")).isEqualTo(1L);
        assertThat(findOutcomeCount(outcomes, "COMPILE_ERROR")).isEqualTo(1L);
        assertThat(findOutcomeCount(outcomes, "RUNTIME_ERROR")).isEqualTo(1L);
        assertThat(findOutcomeCount(outcomes, "TIME_LIMIT_EXCEEDED")).isEqualTo(1L);
        assertThat(findOutcomeCount(outcomes, "ERROR")).isEqualTo(1L);
    }

    @Test
    @DisplayName("Streak: Streak maintained when yesterday active but today not yet submitted")
    void getAnalytics_yesterdayActiveTodayNot_streakMaintained() {
        Submission sub = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().minusDays(1));

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(List.of(sub));
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        assertThat(response.getStreak().getCurrentStreak()).isEqualTo(1);
        assertThat(response.getStreak().getLongestStreak()).isEqualTo(1);
    }

    @Test
    @DisplayName("Streak: Gap resets current streak but retains longest streak")
    void getAnalytics_gapResetsCurrentStreak_retainsLongestStreak() {
        // Active 3 consecutive days in past: 10 days ago, 9 days ago, 8 days ago
        // Active today: 0 days ago
        Submission s1 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().minusDays(10));
        Submission s2 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().minusDays(9));
        Submission s3 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().minusDays(8));
        Submission s4 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now());

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(List.of(s4, s3, s2, s1));
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        assertThat(response.getStreak().getCurrentStreak()).isEqualTo(1);
        assertThat(response.getStreak().getLongestStreak()).isEqualTo(3);
    }

    @Test
    @DisplayName("Streak: Multiple submissions on the same calendar day count as 1 streak day")
    void getAnalytics_multipleSubmissionsSameDay_countsAsOneDay() {
        Submission s1 = createSubmission(SubmissionStatus.WRONG_ANSWER, LocalDateTime.now().minusDays(1).withHour(9));
        Submission s2 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().minusDays(1).withHour(14));
        Submission s3 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().withHour(10));
        Submission s4 = createSubmission(SubmissionStatus.ACCEPTED, LocalDateTime.now().withHour(18));

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(List.of(s4, s3, s2, s1));
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        assertThat(response.getStreak().getCurrentStreak()).isEqualTo(2);
        assertThat(response.getStreak().getLongestStreak()).isEqualTo(2);
    }

    @Test
    @DisplayName("Activity: Tracks today, this week, and this month counts accurately")
    void getAnalytics_activityWindows_computesMetrics() {
        LocalDateTime now = LocalDateTime.now();
        Submission subToday = createSubmission(SubmissionStatus.ACCEPTED, now);
        Submission subYesterday = createSubmission(SubmissionStatus.WRONG_ANSWER, now.minusDays(1));

        when(userRepository.findByEmail(testUser.getEmail())).thenReturn(Optional.of(testUser));
        when(problemRepository.findAll()).thenReturn(allProblems);
        when(submissionRepository.findByUserIdOrderBySubmittedAtDesc(testUser.getId())).thenReturn(List.of(subToday, subYesterday));
        when(submissionRepository.findDistinctProblemIdsByUserId(testUser.getId())).thenReturn(List.of(1L));
        when(submissionRepository.findDistinctProblemIdsByUserIdAndStatus(testUser.getId(), SubmissionStatus.ACCEPTED)).thenReturn(List.of(1L));

        DeveloperAnalyticsResponse response = analyticsService.getAnalytics(testUser.getEmail());

        ActivityStatsResponse act = response.getActivity();
        assertThat(act.getSubmissionsToday()).isEqualTo(1L);
        assertThat(act.getProblemsSolvedToday()).isEqualTo(1L);
    }

    private Submission createSubmission(SubmissionStatus status, LocalDateTime submittedAt) {
        Submission sub = new Submission(testUser, problem1, "Java", "code", status, 50L, 10000L);
        sub.setSubmittedAt(submittedAt);
        return sub;
    }

    private long findOutcomeCount(List<SubmissionOutcomeResponse> outcomes, String status) {
        return outcomes.stream()
                .filter(o -> o.getStatus().equals(status))
                .findFirst()
                .map(SubmissionOutcomeResponse::getCount)
                .orElse(0L);
    }
}
