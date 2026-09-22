package com.devmirror.service;

import com.devmirror.dto.SubmissionResponse;
import com.devmirror.entity.Submission;

/**
 * Service contract for evaluating code submissions against problem test cases.
 */
public interface TestCaseEvaluationService {

    /**
     * Evaluates a submission against all configured test cases for its problem.
     * Compiles once, executes test cases in isolated Docker containers, compares outputs,
     * persists test case results, updates the submission status and execution metrics in the database,
     * and returns the evaluation response DTO.
     *
     * @param submission the submission to evaluate
     * @return enriched submission response DTO containing overall status, pass counts, and test results
     */
    SubmissionResponse evaluate(Submission submission);
}
