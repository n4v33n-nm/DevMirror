package com.devmirror.controller;

import com.devmirror.dto.ProblemResponse;
import com.devmirror.dto.TestCaseResponse;
import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.service.ProblemService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Controller exposing protected REST APIs for coding problems and sample test cases.
 * Supports retrieving all problems, fetching single problems, and retrieving public test cases.
 */
@RestController
@RequestMapping({"/api/problems", "/api/v1/problems"})
public class ProblemController {

    private final ProblemService problemService;

    public ProblemController(ProblemService problemService) {
        this.problemService = problemService;
    }

    /**
     * Retrieve all available coding problems with optional filtering.
     *
     * @param difficulty optional filter for difficulty (EASY, MEDIUM, HARD)
     * @param category   optional filter for category (ARRAY, STRING, etc.)
     * @return list of coding problems matching criteria
     */
    @GetMapping
    public ResponseEntity<List<ProblemResponse>> getProblems(
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(required = false) Category category
    ) {
        List<ProblemResponse> problems = problemService.getProblems(difficulty, category);
        return ResponseEntity.ok(problems);
    }

    /**
     * Retrieve a specific coding problem by its ID.
     *
     * @param id problem identifier
     * @return problem details
     */
    @GetMapping("/{id}")
    public ResponseEntity<ProblemResponse> getProblemById(@PathVariable Long id) {
        ProblemResponse problem = problemService.getProblemById(id);
        return ResponseEntity.ok(problem);
    }

    /**
     * Retrieve public sample test cases for a coding problem.
     * Hidden test cases are strictly excluded to prevent information leakage.
     *
     * @param id problem identifier
     * @return list of public test cases
     */
    @GetMapping("/{id}/testcases")
    public ResponseEntity<List<TestCaseResponse>> getProblemTestCases(@PathVariable Long id) {
        List<TestCaseResponse> testCases = problemService.getProblemTestCases(id);
        return ResponseEntity.ok(testCases);
    }
}
