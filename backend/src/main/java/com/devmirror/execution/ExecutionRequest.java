package com.devmirror.execution;

import java.util.ArrayList;
import java.util.List;

/**
 * Data transfer object encapsulating a code execution request for a sandbox worker.
 * Contains only the required code and test metadata; excludes sensitive user credentials or system details.
 */
public class ExecutionRequest {

    private Long submissionId;
    private String language;
    private String sourceCode;
    private List<TestCasePayload> testCases = new ArrayList<>();

    public ExecutionRequest() {
    }

    public ExecutionRequest(Long submissionId, String language, String sourceCode) {
        this.submissionId = submissionId;
        this.language = language;
        this.sourceCode = sourceCode;
        this.testCases = new ArrayList<>();
    }

    public ExecutionRequest(Long submissionId, String language, String sourceCode, List<TestCasePayload> testCases) {
        this.submissionId = submissionId;
        this.language = language;
        this.sourceCode = sourceCode;
        this.testCases = testCases != null ? testCases : new ArrayList<>();
    }

    public Long getSubmissionId() {
        return submissionId;
    }

    public void setSubmissionId(Long submissionId) {
        this.submissionId = submissionId;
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

    public List<TestCasePayload> getTestCases() {
        return testCases;
    }

    public void setTestCases(List<TestCasePayload> testCases) {
        this.testCases = testCases != null ? testCases : new ArrayList<>();
    }
}
