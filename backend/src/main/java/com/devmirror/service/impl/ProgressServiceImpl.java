package com.devmirror.service.impl;

import com.devmirror.dto.CategoryProgressResponse;
import com.devmirror.dto.SubmissionResponse;
import com.devmirror.dto.UserProgressResponse;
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
import com.devmirror.service.ProgressService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Service implementation calculating real, database-driven progress analytics for authenticated users.
 */
@Service
@Transactional(readOnly = true)
public class ProgressServiceImpl implements ProgressService {

    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final SubmissionRepository submissionRepository;

    public ProgressServiceImpl(
            UserRepository userRepository,
            ProblemRepository problemRepository,
            SubmissionRepository submissionRepository
    ) {
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.submissionRepository = submissionRepository;
    }

    @Override
    public UserProgressResponse getUserProgress(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", userEmail));

        List<Problem> allProblems = problemRepository.findAll();
        List<Submission> userSubmissions = submissionRepository.findByUserIdOrderBySubmittedAtDesc(user.getId());

        Set<Long> solvedProblemIds = new HashSet<>(
                submissionRepository.findDistinctProblemIdsByUserIdAndStatus(user.getId(), SubmissionStatus.ACCEPTED)
        );

        UserProgressResponse response = new UserProgressResponse();

        int totalProblems = allProblems.size();
        int totalSolved = solvedProblemIds.size();
        int totalSubmissions = userSubmissions.size();
        int acceptedSubmissions = (int) userSubmissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED)
                .count();

        double acceptanceRate = totalSubmissions > 0
                ? Math.round(((double) acceptedSubmissions / totalSubmissions) * 1000.0) / 10.0
                : 0.0;

        response.setTotalProblems(totalProblems);
        response.setTotalSolved(totalSolved);
        response.setTotalSubmissions(totalSubmissions);
        response.setAcceptedSubmissions(acceptedSubmissions);
        response.setAcceptanceRate(acceptanceRate);

        // Difficulty metrics
        int easyTotal = (int) allProblems.stream().filter(p -> p.getDifficulty() == Difficulty.EASY).count();
        int easySolved = (int) allProblems.stream()
                .filter(p -> p.getDifficulty() == Difficulty.EASY && solvedProblemIds.contains(p.getId()))
                .count();

        int mediumTotal = (int) allProblems.stream().filter(p -> p.getDifficulty() == Difficulty.MEDIUM).count();
        int mediumSolved = (int) allProblems.stream()
                .filter(p -> p.getDifficulty() == Difficulty.MEDIUM && solvedProblemIds.contains(p.getId()))
                .count();

        int hardTotal = (int) allProblems.stream().filter(p -> p.getDifficulty() == Difficulty.HARD).count();
        int hardSolved = (int) allProblems.stream()
                .filter(p -> p.getDifficulty() == Difficulty.HARD && solvedProblemIds.contains(p.getId()))
                .count();

        response.setEasyTotal(easyTotal);
        response.setEasySolved(easySolved);
        response.setMediumTotal(mediumTotal);
        response.setMediumSolved(mediumSolved);
        response.setHardTotal(hardTotal);
        response.setHardSolved(hardSolved);

        // Category metrics: calculate for all categories
        List<CategoryProgressResponse> categoryProgressList = new ArrayList<>();
        for (Category category : Category.values()) {
            int catTotal = (int) allProblems.stream().filter(p -> p.getCategory() == category).count();
            int catSolved = (int) allProblems.stream()
                    .filter(p -> p.getCategory() == category && solvedProblemIds.contains(p.getId()))
                    .count();
            categoryProgressList.add(CategoryProgressResponse.of(category, catSolved, catTotal));
        }
        response.setCategoryProgress(categoryProgressList);

        // Recent Submissions (up to 10)
        List<SubmissionResponse> recentSubmissions = userSubmissions.stream()
                .limit(10)
                .map(SubmissionResponse::fromEntity)
                .toList();
        response.setRecentSubmissions(recentSubmissions);

        // Recent Solved Problem Titles (distinct, ordered by most recent accepted submission)
        List<String> recentSolved = userSubmissions.stream()
                .filter(s -> s.getStatus() == SubmissionStatus.ACCEPTED && s.getProblem() != null)
                .map(s -> s.getProblem().getTitle())
                .distinct()
                .limit(5)
                .toList();
        response.setRecentSolvedProblems(recentSolved);

        // Streak calculation
        response.setCurrentStreak(calculateStreak(userSubmissions));

        return response;
    }

    private int calculateStreak(List<Submission> submissions) {
        if (submissions == null || submissions.isEmpty()) {
            return 0;
        }

        Set<LocalDate> activeDates = submissions.stream()
                .filter(s -> s.getSubmittedAt() != null)
                .map(s -> s.getSubmittedAt().toLocalDate())
                .collect(Collectors.toSet());

        if (activeDates.isEmpty()) {
            return 0;
        }

        LocalDate today = LocalDate.now();
        LocalDate checkDate = today;

        // If no submission today, check if yesterday was active
        if (!activeDates.contains(today)) {
            checkDate = today.minusDays(1);
            if (!activeDates.contains(checkDate)) {
                return 0;
            }
        }

        int streak = 0;
        while (activeDates.contains(checkDate)) {
            streak++;
            checkDate = checkDate.minusDays(1);
        }

        return streak;
    }
}
