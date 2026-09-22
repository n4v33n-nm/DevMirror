package com.devmirror.service;

import com.devmirror.dto.ProblemResponse;
import com.devmirror.dto.TestCaseResponse;
import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;

import java.util.List;

/**
 * Service contract for managing coding problems and retrieving sample test cases.
 */
public interface ProblemService {

    /**
     * Retrieve all available coding problems with optional filtering.
     *
     * @param difficulty optional filter for difficulty
     * @param category   optional filter for category
     * @return list of problem response DTOs
     */
    List<ProblemResponse> getProblems(Difficulty difficulty, Category category);

    /**
     * Retrieve a specific coding problem by its ID.
     *
     * @param id problem identifier
     * @return problem details DTO
     */
    ProblemResponse getProblemById(Long id);

    /**
     * Retrieves public (sample) test cases for a problem.
     * Hidden test cases are never exposed to clients through this method.
     *
     * @param problemId problem identifier
     * @return list of public test case response DTOs
     */
    List<TestCaseResponse> getProblemTestCases(Long problemId);
}
