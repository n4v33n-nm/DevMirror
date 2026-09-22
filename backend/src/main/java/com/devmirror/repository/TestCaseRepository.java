package com.devmirror.repository;

import com.devmirror.entity.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA repository for {@link TestCase} entities.
 */
@Repository
public interface TestCaseRepository extends JpaRepository<TestCase, Long> {

    /**
     * Retrieves all test cases belonging to a specific problem, ordered by ID ascending.
     */
    List<TestCase> findByProblemIdOrderByIdAsc(Long problemId);

    /**
     * Retrieves all non-hidden (public) test cases for a problem, suitable for user-facing API display.
     */
    List<TestCase> findByProblemIdAndHiddenFalseOrderByIdAsc(Long problemId);

    /**
     * Counts the total number of test cases defined for a problem.
     */
    long countByProblemId(Long problemId);
}
