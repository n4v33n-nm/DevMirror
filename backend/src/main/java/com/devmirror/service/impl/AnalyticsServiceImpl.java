package com.devmirror.service.impl;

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
import com.devmirror.service.AnalyticsService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Service implementation providing live, database-backed developer analytics.
 * All computations are dynamically calculated from the authenticated user's submission history.
 *
 * Timezone Strategy:
 * Uses {@link LocalDate#now()} and {@link LocalDateTime} corresponding to the server's local timeline
 * consistently across date window truncations, streak assessments, and weekly activity timelines.
 */
@Service
@Transactional(readOnly = true)
public class AnalyticsServiceImpl implements AnalyticsService {

    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final SubmissionRepository submissionRepository;

    public AnalyticsServiceImpl(
            UserRepository userRepository,
            ProblemRepository problemRepository,
            SubmissionRepository submissionRepository
    ) {
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.submissionRepository = submissionRepository;
    }

    @Override
    public DeveloperAnalyticsResponse getAnalytics(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", userEmail));

        Long userId = user.getId();
        List<Problem> allProblems = problemRepository.findAll();
        List<Submission> userSubmissions = submissionRepository.findByUserIdOrderBySubmittedAtDesc(userId);

        Set<Long> attemptedProblemIds = new HashSet<>(submissionRepository.findDistinctProblemIdsByUserId(userId));
        Set<Long> solvedProblemIds = new HashSet<>(
                submissionRepository.findDistinctProblemIdsByUserIdAndStatus(userId, SubmissionStatus.ACCEPTED)
        );

        OverallStatsResponse overall = calculateOverallStats(userSubmissions, attemptedProblemIds, solvedProblemIds);
        List<DifficultyStatsResponse> difficultyStats = calculateDifficultyStats(allProblems, attemptedProblemIds, solvedProblemIds);
        List<CategoryStatsResponse> categoryStats = calculateCategoryStats(allProblems, attemptedProblemIds, solvedProblemIds);
        List<SubmissionOutcomeResponse> submissionOutcomes = calculateSubmissionOutcomes(userSubmissions);
        ActivityStatsResponse activity = calculateActivityStats(userSubmissions);
        StreakStatsResponse streak = calculateStreakStats(userSubmissions);
        List<DailyActivityResponse> weeklyActivity = calculateWeeklyActivity(userSubmissions);

        return new DeveloperAnalyticsResponse(
                overall,
                difficultyStats,
                categoryStats,
                submissionOutcomes,
                activity,
                streak,
                weeklyActivity
        );
    }

    private OverallStatsResponse calculateOverallStats(
            List<Submission> submissions,
            Set<Long> attemptedProblemIds,
            Set<Long> solvedProblemIds
    ) {
        long totalSubmissions = submissions.size();
        long totalProblemsAttempted = attemptedProblemIds.size();
        long totalProblemsSolved = solvedProblemIds.size();

        long acceptedCount = submissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED)
                .count();

        double acceptanceRate = totalSubmissions > 0
                ? Math.round(((double) acceptedCount / totalSubmissions) * 1000.0) / 10.0
                : 0.0;

        // Average attempts per solved problem: total submissions submitted on solved problems / solved count
        long attemptsOnSolvedProblems = submissions.stream()
                .filter(s -> s.getProblem() != null && solvedProblemIds.contains(s.getProblem().getId()))
                .count();

        double averageAttemptsPerSolvedProblem = totalProblemsSolved > 0
                ? Math.round(((double) attemptsOnSolvedProblems / totalProblemsSolved) * 10.0) / 10.0
                : 0.0;

        // Average execution time for accepted submissions
        double avgExecutionTimeMs = submissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED && s.getExecutionTimeMs() != null)
                .mapToLong(Submission::getExecutionTimeMs)
                .average()
                .orElse(0.0);
        avgExecutionTimeMs = Math.round(avgExecutionTimeMs * 10.0) / 10.0;

        // Average memory usage for accepted submissions
        double avgMemoryUsedKb = submissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED && s.getMemoryUsedKb() != null)
                .mapToLong(Submission::getMemoryUsedKb)
                .average()
                .orElse(0.0);
        avgMemoryUsedKb = Math.round(avgMemoryUsedKb * 10.0) / 10.0;

        return new OverallStatsResponse(
                totalSubmissions,
                totalProblemsAttempted,
                totalProblemsSolved,
                acceptanceRate,
                averageAttemptsPerSolvedProblem,
                avgExecutionTimeMs,
                avgMemoryUsedKb
        );
    }

    private List<DifficultyStatsResponse> calculateDifficultyStats(
            List<Problem> allProblems,
            Set<Long> attemptedProblemIds,
            Set<Long> solvedProblemIds
    ) {
        List<DifficultyStatsResponse> list = new ArrayList<>();
        for (Difficulty diff : Difficulty.values()) {
            List<Problem> problemsInDiff = allProblems.stream()
                    .filter(p -> p.getDifficulty() == diff)
                    .toList();

            long totalProblems = problemsInDiff.size();
            Set<Long> idsInDiff = problemsInDiff.stream().map(Problem::getId).collect(Collectors.toSet());

            long attempted = attemptedProblemIds.stream().filter(idsInDiff::contains).count();
            long solved = solvedProblemIds.stream().filter(idsInDiff::contains).count();

            list.add(DifficultyStatsResponse.of(diff.name(), attempted, solved, totalProblems));
        }
        return list;
    }

    private List<CategoryStatsResponse> calculateCategoryStats(
            List<Problem> allProblems,
            Set<Long> attemptedProblemIds,
            Set<Long> solvedProblemIds
    ) {
        List<CategoryStatsResponse> list = new ArrayList<>();
        for (Category cat : Category.values()) {
            List<Problem> problemsInCat = allProblems.stream()
                    .filter(p -> p.getCategory() == cat)
                    .toList();

            long totalProblems = problemsInCat.size();
            Set<Long> idsInCat = problemsInCat.stream().map(Problem::getId).collect(Collectors.toSet());

            long attempted = attemptedProblemIds.stream().filter(idsInCat::contains).count();
            long solved = solvedProblemIds.stream().filter(idsInCat::contains).count();

            list.add(CategoryStatsResponse.of(cat.name(), attempted, solved, totalProblems));
        }
        return list;
    }

    private List<SubmissionOutcomeResponse> calculateSubmissionOutcomes(List<Submission> submissions) {
        List<SubmissionOutcomeResponse> outcomes = new ArrayList<>();
        // Predefined factual status categories
        SubmissionStatus[] trackedStatuses = {
                SubmissionStatus.ACCEPTED,
                SubmissionStatus.WRONG_ANSWER,
                SubmissionStatus.COMPILE_ERROR,
                SubmissionStatus.RUNTIME_ERROR,
                SubmissionStatus.TIME_LIMIT_EXCEEDED,
                SubmissionStatus.ERROR
        };

        for (SubmissionStatus status : trackedStatuses) {
            long count = submissions.stream()
                    .filter(s -> s.getStatus() == status)
                    .count();
            outcomes.add(SubmissionOutcomeResponse.of(status, count));
        }
        return outcomes;
    }

    private ActivityStatsResponse calculateActivityStats(List<Submission> submissions) {
        LocalDate today = LocalDate.now();
        LocalDateTime startOfToday = today.atStartOfDay();
        LocalDateTime startOfWeek = today.with(DayOfWeek.MONDAY).atStartOfDay();
        LocalDateTime startOfMonth = today.withDayOfMonth(1).atStartOfDay();

        long submissionsToday = submissions.stream()
                .filter(s -> s.getSubmittedAt() != null && !s.getSubmittedAt().isBefore(startOfToday))
                .count();

        long submissionsThisWeek = submissions.stream()
                .filter(s -> s.getSubmittedAt() != null && !s.getSubmittedAt().isBefore(startOfWeek))
                .count();

        long submissionsThisMonth = submissions.stream()
                .filter(s -> s.getSubmittedAt() != null && !s.getSubmittedAt().isBefore(startOfMonth))
                .count();

        long problemsSolvedToday = submissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED
                        && s.getProblem() != null
                        && s.getSubmittedAt() != null
                        && !s.getSubmittedAt().isBefore(startOfToday))
                .map(s -> s.getProblem().getId())
                .distinct()
                .count();

        long problemsSolvedThisWeek = submissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED
                        && s.getProblem() != null
                        && s.getSubmittedAt() != null
                        && !s.getSubmittedAt().isBefore(startOfWeek))
                .map(s -> s.getProblem().getId())
                .distinct()
                .count();

        long problemsSolvedThisMonth = submissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED
                        && s.getProblem() != null
                        && s.getSubmittedAt() != null
                        && !s.getSubmittedAt().isBefore(startOfMonth))
                .map(s -> s.getProblem().getId())
                .distinct()
                .count();

        return new ActivityStatsResponse(
                submissionsToday,
                submissionsThisWeek,
                submissionsThisMonth,
                problemsSolvedToday,
                problemsSolvedThisWeek,
                problemsSolvedThisMonth
        );
    }

    private StreakStatsResponse calculateStreakStats(List<Submission> submissions) {
        if (submissions == null || submissions.isEmpty()) {
            return new StreakStatsResponse(0, 0);
        }

        Set<LocalDate> activeDates = submissions.stream()
                .filter(s -> s.getSubmittedAt() != null)
                .map(s -> s.getSubmittedAt().toLocalDate())
                .collect(Collectors.toSet());

        if (activeDates.isEmpty()) {
            return new StreakStatsResponse(0, 0);
        }

        LocalDate today = LocalDate.now();
        LocalDate checkDate = today;

        // Current streak: If no submission today, check if yesterday was active
        if (!activeDates.contains(today)) {
            checkDate = today.minusDays(1);
            if (!activeDates.contains(checkDate)) {
                checkDate = null;
            }
        }

        int currentStreak = 0;
        if (checkDate != null) {
            while (activeDates.contains(checkDate)) {
                currentStreak++;
                checkDate = checkDate.minusDays(1);
            }
        }

        // Longest streak: iterate chronologically across all unique active calendar dates
        List<LocalDate> sortedDates = activeDates.stream().sorted().toList();
        int longestStreak = 1;
        int currentRun = 1;

        for (int i = 1; i < sortedDates.size(); i++) {
            LocalDate prev = sortedDates.get(i - 1);
            LocalDate curr = sortedDates.get(i);

            if (curr.equals(prev.plusDays(1))) {
                currentRun++;
                if (currentRun > longestStreak) {
                    longestStreak = currentRun;
                }
            } else {
                currentRun = 1;
            }
        }

        return new StreakStatsResponse(currentStreak, longestStreak);
    }

    private List<DailyActivityResponse> calculateWeeklyActivity(List<Submission> submissions) {
        LocalDate today = LocalDate.now();
        List<DailyActivityResponse> weeklyActivity = new ArrayList<>();

        // Generate the 7-day chronological window (last 6 days up to today)
        for (int i = 6; i >= 0; i--) {
            LocalDate targetDate = today.minusDays(i);

            long daySubmissions = submissions.stream()
                    .filter(s -> s.getSubmittedAt() != null && s.getSubmittedAt().toLocalDate().equals(targetDate))
                    .count();

            long daySolved = submissions.stream()
                    .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED
                            && s.getProblem() != null
                            && s.getSubmittedAt() != null
                            && s.getSubmittedAt().toLocalDate().equals(targetDate))
                    .map(s -> s.getProblem().getId())
                    .distinct()
                    .count();

            weeklyActivity.add(new DailyActivityResponse(targetDate.toString(), daySubmissions, daySolved));
        }

        return weeklyActivity;
    }
}
