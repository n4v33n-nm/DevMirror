package com.devmirror.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Request payload for submitting a code solution for a specific problem.
 */
public class CreateSubmissionRequest {

    @NotNull(message = "problemId is required")
    private Long problemId;

    @NotBlank(message = "language is required")
    @Size(max = 50, message = "language cannot exceed 50 characters")
    private String language;

    @NotBlank(message = "sourceCode is required")
    private String sourceCode;

    public CreateSubmissionRequest() {
    }

    public CreateSubmissionRequest(Long problemId, String language, String sourceCode) {
        this.problemId = problemId;
        this.language = language;
        this.sourceCode = sourceCode;
    }

    public Long getProblemId() {
        return problemId;
    }

    public void setProblemId(Long problemId) {
        this.problemId = problemId;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getSourceCode() {
        return sourceCode;
    }

    public void setSourceCode(String sourceCode) {
        this.sourceCode = sourceCode;
    }
}
