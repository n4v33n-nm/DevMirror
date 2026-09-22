package com.devmirror.service.impl;

import com.devmirror.dto.ProblemResponse;
import com.devmirror.dto.TestCaseResponse;
import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.TestCase;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.User;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.ProblemService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Service implementation for managing and querying coding problems and their public test cases.
 */
@Service
@Transactional(readOnly = true)
public class ProblemServiceImpl implements ProblemService {

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;

    public ProblemServiceImpl(
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            SubmissionRepository submissionRepository,
            UserRepository userRepository
    ) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.submissionRepository = submissionRepository;
        this.userRepository = userRepository;
    }

    @Override
    public List<ProblemResponse> getProblems(Difficulty difficulty, Category category) {
        return getProblems(difficulty, category, null);
    }

    @Override
    public List<ProblemResponse> getProblems(Difficulty difficulty, Category category, String userEmail) {
        List<Problem> problems;

        if (difficulty != null && category != null) {
            problems = problemRepository.findByDifficultyAndCategory(difficulty, category);
        } else if (difficulty != null) {
            problems = problemRepository.findByDifficulty(difficulty);
        } else if (category != null) {
            problems = problemRepository.findByCategory(category);
        } else {
            problems = problemRepository.findAll();
        }

        Set<Long> solvedProblemIds = getSolvedProblemIdsForUser(userEmail);

        return problems.stream()
                .map(problem -> {
                    ProblemResponse res = ProblemResponse.fromEntity(problem);
                    res.setSolved(solvedProblemIds.contains(problem.getId()));
                    return res;
                })
                .toList();
    }

    @Override
    public ProblemResponse getProblemById(Long id) {
        return getProblemById(id, null);
    }

    @Override
    public ProblemResponse getProblemById(Long id, String userEmail) {
        Problem problem = problemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Problem", "id", id));
        ProblemResponse res = ProblemResponse.fromEntity(problem);
        Set<Long> solvedProblemIds = getSolvedProblemIdsForUser(userEmail);
        res.setSolved(solvedProblemIds.contains(id));
        return res;
    }

    private Set<Long> getSolvedProblemIdsForUser(String userEmail) {
        if (userEmail == null || userEmail.isBlank()) {
            return Collections.emptySet();
        }
        User user = userRepository.findByEmail(userEmail).orElse(null);
        if (user == null) {
            return Collections.emptySet();
        }
        List<Long> solvedIds = submissionRepository.findDistinctProblemIdsByUserIdAndStatus(user.getId(), SubmissionStatus.ACCEPTED);
        return new HashSet<>(solvedIds);
    }

    @Override
    public List<TestCaseResponse> getProblemTestCases(Long problemId) {
        // Validate problem existence first
        if (!problemRepository.existsById(problemId)) {
            throw new ResourceNotFoundException("Problem", "id", problemId);
        }

        // Return only non-hidden test cases to protect backend assessment integrity
        List<TestCase> publicCases = testCaseRepository.findByProblemIdAndHiddenFalseOrderByIdAsc(problemId);
        return publicCases.stream()
                .map(TestCaseResponse::fromEntity)
                .toList();
    }
}
