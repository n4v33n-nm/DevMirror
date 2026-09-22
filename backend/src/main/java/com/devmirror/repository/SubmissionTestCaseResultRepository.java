package com.devmirror.repository;

import com.devmirror.entity.SubmissionTestCaseResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA repository for {@link SubmissionTestCaseResult} entities.
 */
@Repository
public interface SubmissionTestCaseResultRepository extends JpaRepository<SubmissionTestCaseResult, Long> {

    /**
     * Retrieves all individual test case execution results for a given submission, ordered by ID ascending.
     */
    List<SubmissionTestCaseResult> findBySubmissionIdOrderByIdAsc(Long submissionId);

    /**
     * Deletes all results associated with a submission.
     */
    void deleteBySubmissionId(Long submissionId);
}
