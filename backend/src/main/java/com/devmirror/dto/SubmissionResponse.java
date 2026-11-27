package com.devmirror.dto;

import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Data transfer object representing the status, execution metrics, and test case outcomes of a code submission.
 * Note: Source code and hidden test case answers are intentionally omitted from standard submission responses.
 */
public class SubmissionResponse {

    private Long id;
    private Long submissionId;
    private Long problemId;
    private String problemTitle;
    private String language;
    private SubmissionStatus status;
    private Long executionTimeMs;
    private Long memoryUsedKb;
    private LocalDateTime submittedAt;
    private Integer passedTests;
    private Integer totalTests;
    private String code;
    private List<SubmissionTestCaseResultResponse> testResults = new ArrayList<>();

    public SubmissionResponse() {
    }

    public SubmissionResponse(
            Long id,
            Long problemId,
            String language,
            SubmissionStatus status,
            Long executionTimeMs,
            Long memoryUsedKb,
            LocalDateTime submittedAt
    ) {
        this.id = id;
        this.submissionId = id;
        this.problemId = problemId;
        this.language = language;
        this.status = status;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
        this.submittedAt = submittedAt;
    }

    public SubmissionResponse(
            Long id,
            Long problemId,
            String language,
            SubmissionStatus status,
            Long executionTimeMs,
            Long memoryUsedKb,
            LocalDateTime submittedAt,
            Integer passedTests,
            Integer totalTests,
            List<SubmissionTestCaseResultResponse> testResults
    ) {
        this.id = id;
        this.submissionId = id;
        this.problemId = problemId;
        this.language = language;
        this.status = status;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
        this.submittedAt = submittedAt;
        this.passedTests = passedTests;
        this.totalTests = totalTests;
        this.testResults = testResults != null ? testResults : new ArrayList<>();
    }

    /**
     * Converts a {@link Submission} entity into a safe {@link SubmissionResponse} DTO without test results.
     */
    public static SubmissionResponse fromEntity(Submission submission) {
        if (submission == null) {
            return null;
        }
        SubmissionResponse response = new SubmissionResponse(
                submission.getId(),
                submission.getProblem() != null ? submission.getProblem().getId() : null,
                submission.getLanguage(),
                submission.getStatus(),
                submission.getExecutionTimeMs(),
                submission.getMemoryUsedKb(),
                submission.getSubmittedAt()
        );
        if (submission.getProblem() != null) {
            response.setProblemTitle(submission.getProblem().getTitle());
        }
        response.setCode(submission.getSourceCode());
        return response;
    }

    /**
     * Converts a {@link Submission} entity into an enriched {@link SubmissionResponse} DTO with evaluation test results.
     */
    public static SubmissionResponse fromEntity(
            Submission submission,
            Integer passedTests,
            Integer totalTests,
            List<SubmissionTestCaseResultResponse> testResults
    ) {
        if (submission == null) {
            return null;
        }
        SubmissionResponse response = new SubmissionResponse(
                submission.getId(),
                submission.getProblem() != null ? submission.getProblem().getId() : null,
                submission.getLanguage(),
                submission.getStatus(),
                submission.getExecutionTimeMs(),
                submission.getMemoryUsedKb(),
                submission.getSubmittedAt(),
                passedTests,
                totalTests,
                testResults
        );
        if (submission.getProblem() != null) {
            response.setProblemTitle(submission.getProblem().getTitle());
        }
        response.setCode(submission.getSourceCode());
        return response;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
        this.submissionId = id;
    }

    public Long getSubmissionId() {
        return submissionId != null ? submissionId : id;
    }

    public void setSubmissionId(Long submissionId) {
        this.submissionId = submissionId;
        if (this.id == null) {
            this.id = submissionId;
        }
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

    public SubmissionStatus getStatus() {
        return status;
    }

    public void setStatus(SubmissionStatus status) {
        this.status = status;
    }

    public Long getExecutionTimeMs() {
        return executionTimeMs;
    }

    public void setExecutionTimeMs(Long executionTimeMs) {
        this.executionTimeMs = executionTimeMs;
    }

    public Long getMemoryUsedKb() {
        return memoryUsedKb;
    }

    public void setMemoryUsedKb(Long memoryUsedKb) {
        this.memoryUsedKb = memoryUsedKb;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public Integer getPassedTests() {
        return passedTests;
    }

    public void setPassedTests(Integer passedTests) {
        this.passedTests = passedTests;
    }

    public Integer getTotalTests() {
        return totalTests;
    }

    public void setTotalTests(Integer totalTests) {
        this.totalTests = totalTests;
    }

    public List<SubmissionTestCaseResultResponse> getTestResults() {
        return testResults;
    }

    public void setTestResults(List<SubmissionTestCaseResultResponse> testResults) {
        this.testResults = testResults != null ? testResults : new ArrayList<>();
    }

    public List<SubmissionTestCaseResultResponse> getTestCases() {
        return testResults;
    }

    public void setTestCases(List<SubmissionTestCaseResultResponse> testCases) {
        this.testResults = testCases != null ? testCases : new ArrayList<>();
    }

    public String getProblemTitle() {
        return problemTitle;
    }

    public void setProblemTitle(String problemTitle) {
        this.problemTitle = problemTitle;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }
}
