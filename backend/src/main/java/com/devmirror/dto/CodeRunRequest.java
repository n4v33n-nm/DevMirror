package com.devmirror.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * Request payload for transient code execution with custom test input.
 * Does NOT create or persist a submission record in the database.
 */
public class CodeRunRequest {

    @NotNull(message = "problemId is required")
    private Long problemId;

    @NotBlank(message = "language is required")
    @Size(max = 50, message = "language cannot exceed 50 characters")
    private String language;

    @NotBlank(message = "sourceCode is required")
    private String sourceCode;

    private String input;

    private Long testCaseId;

    private String expectedOutput;

    public CodeRunRequest() {
    }

    public CodeRunRequest(Long problemId, String language, String sourceCode, String input) {
        this(problemId, language, sourceCode, input, null, null);
    }

    public CodeRunRequest(Long problemId, String language, String sourceCode, String input, Long testCaseId, String expectedOutput) {
        this.problemId = problemId;
        this.language = language;
        this.sourceCode = sourceCode;
        this.input = input;
        this.testCaseId = testCaseId;
        this.expectedOutput = expectedOutput;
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

    public String getInput() {
        return input;
    }

    public void setInput(String input) {
        this.input = input;
    }

    public Long getTestCaseId() {
        return testCaseId;
    }

    public void setTestCaseId(Long testCaseId) {
        this.testCaseId = testCaseId;
    }

    public String getExpectedOutput() {
        return expectedOutput;
    }

    public void setExpectedOutput(String expectedOutput) {
        this.expectedOutput = expectedOutput;
    }
}
