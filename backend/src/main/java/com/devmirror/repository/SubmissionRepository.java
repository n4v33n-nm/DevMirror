package com.devmirror.repository;

import com.devmirror.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA repository for {@link Submission} entities.
 * Supports finding submissions by user, problem, user and problem, and ID belonging to a specific user.
 */
@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {

    /**
     * Find all submissions submitted by a specific user ID, ordered by submission timestamp descending.
     */
    List<Submission> findByUserIdOrderBySubmittedAtDesc(Long userId);

    /**
     * Find all submissions associated with a specific problem ID, ordered by submission timestamp descending.
     */
    List<Submission> findByProblemIdOrderBySubmittedAtDesc(Long problemId);

    /**
     * Find all submissions by a user for a specific problem, ordered by submission timestamp descending.
     */
    List<Submission> findByUserIdAndProblemIdOrderBySubmittedAtDesc(Long userId, Long problemId);

    /**
     * Find a specific submission by its ID ensuring it belongs to the given user ID.
     */
    Optional<Submission> findByIdAndUserId(Long id, Long userId);
}
