package com.devmirror.repository;

import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA repository for {@link Problem} entities.
 * Supports finding all problems, looking up by ID, and filtering by difficulty and category.
 */
@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {

    /**
     * Find all problems matching a specific difficulty level.
     */
    List<Problem> findByDifficulty(Difficulty difficulty);

    /**
     * Find all problems matching a specific category.
     */
    List<Problem> findByCategory(Category category);

    /**
     * Find all problems matching both a difficulty level and category.
     */
    List<Problem> findByDifficultyAndCategory(Difficulty difficulty, Category category);

    /**
     * Check if a problem with the given title already exists.
     */
    boolean existsByTitle(String title);

    /**
     * Find a problem by case-insensitive title.
     */
    java.util.Optional<Problem> findByTitleIgnoreCase(String title);
}
