package com.devmirror.dto;

import com.devmirror.entity.Category;
import com.devmirror.entity.Difficulty;
import com.devmirror.entity.Problem;

import java.time.LocalDateTime;

/**
 * Data transfer object representing safe, publicly consumable details of a coding problem.
 */
public class ProblemResponse {

    private Long id;
    private String title;
    private String description;
    private Difficulty difficulty;
    private Category category;
    private String supportedLanguage;
    private String starterCode;
    private String constraints;
    private Boolean solved = false;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ProblemResponse() {
    }

    public ProblemResponse(
            Long id,
            String title,
            String description,
            Difficulty difficulty,
            Category category,
            String supportedLanguage,
            String starterCode,
            String constraints,
            LocalDateTime createdAt,
            LocalDateTime updatedAt
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.category = category;
        this.supportedLanguage = supportedLanguage;
        this.starterCode = starterCode;
        this.constraints = constraints;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Converts a {@link Problem} domain entity into a {@link ProblemResponse} DTO.
     */
    public static ProblemResponse fromEntity(Problem problem) {
        if (problem == null) {
            return null;
        }
        return new ProblemResponse(
                problem.getId(),
                problem.getTitle(),
                problem.getDescription(),
                problem.getDifficulty(),
                problem.getCategory(),
                problem.getSupportedLanguage(),
                problem.getStarterCode(),
                problem.getConstraints(),
                problem.getCreatedAt(),
                problem.getUpdatedAt()
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(Difficulty difficulty) {
        this.difficulty = difficulty;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public String getSupportedLanguage() {
        return supportedLanguage;
    }

    public void setSupportedLanguage(String supportedLanguage) {
        this.supportedLanguage = supportedLanguage;
    }

    public String getStarterCode() {
        return starterCode;
    }

    public void setStarterCode(String starterCode) {
        this.starterCode = starterCode;
    }

    public String getConstraints() {
        return constraints;
    }

    public void setConstraints(String constraints) {
        this.constraints = constraints;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Boolean getSolved() {
        return solved != null && solved;
    }

    public void setSolved(Boolean solved) {
        this.solved = solved;
    }
}
