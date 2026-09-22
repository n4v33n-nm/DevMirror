package com.devmirror.service.impl;

import com.devmirror.dto.ProblemResponse;
import com.devmirror.dto.TestCaseResponse;
import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import com.devmirror.entity.TestCase;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.service.ProblemService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service implementation for managing and querying coding problems and their public test cases.
 */
@Service
@Transactional(readOnly = true)
public class ProblemServiceImpl implements ProblemService {

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;

    public ProblemServiceImpl(ProblemRepository problemRepository, TestCaseRepository testCaseRepository) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
    }

    @Override
    public List<ProblemResponse> getProblems(Difficulty difficulty, Category category) {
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

        return problems.stream()
                .map(ProblemResponse::fromEntity)
                .toList();
    }

    @Override
    public ProblemResponse getProblemById(Long id) {
        Problem problem = problemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Problem", "id", id));
        return ProblemResponse.fromEntity(problem);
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
