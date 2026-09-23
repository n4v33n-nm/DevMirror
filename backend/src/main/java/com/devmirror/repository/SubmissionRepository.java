package com.devmirror.repository;

import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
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

    /**
     * Find distinct problem IDs that a user has solved with a given status (e.g. ACCEPTED).
     */
    @Query("SELECT DISTINCT s.problem.id FROM Submission s WHERE s.user.id = :userId AND s.status = :status")
    List<Long> findDistinctProblemIdsByUserIdAndStatus(@Param("userId") Long userId, @Param("status") SubmissionStatus status);

    /**
     * Find distinct problem IDs that a user has attempted (submitted at least once).
     */
    @Query("SELECT DISTINCT s.problem.id FROM Submission s WHERE s.user.id = :userId")
    List<Long> findDistinctProblemIdsByUserId(@Param("userId") Long userId);

    /**
     * Count total submissions created by a specific user.
     */
    long countByUserId(Long userId);

    /**
     * Count submissions created by a user with a specific status.
     */
    long countByUserIdAndStatus(Long userId, SubmissionStatus status);
}

