package com.devmirror.dto;

import com.devmirror.entity.SubmissionTestCaseResult;
import com.devmirror.entity.TestCaseResultStatus;

/**
 * Data transfer object representing the result of evaluating a single test case.
 * Does not expose sensitive host details or hidden test expected outputs.
 */
public class SubmissionTestCaseResultResponse {

    private Long testCaseId;
    private TestCaseResultStatus status;
    private String actualOutput;
    private Long executionTimeMs;
    private Long memoryUsedKb;
    private String errorMessage;
    private boolean hidden;

    public SubmissionTestCaseResultResponse() {
    }

    public SubmissionTestCaseResultResponse(
            Long testCaseId,
            TestCaseResultStatus status,
            String actualOutput,
            Long executionTimeMs,
            Long memoryUsedKb,
            String errorMessage,
            boolean hidden
    ) {
        this.testCaseId = testCaseId;
        this.status = status;
        this.actualOutput = actualOutput;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
        this.errorMessage = errorMessage;
        this.hidden = hidden;
    }

    public static SubmissionTestCaseResultResponse fromEntity(SubmissionTestCaseResult result) {
        if (result == null) {
            return null;
        }

        boolean isHidden = result.getTestCase() != null && result.getTestCase().isHidden();
        Long testCaseId = result.getTestCase() != null ? result.getTestCase().getId() : null;

        return new SubmissionTestCaseResultResponse(
                testCaseId,
                result.getStatus(),
                isHidden ? null : result.getActualOutput(), // Do not expose actual output for hidden tests
                result.getExecutionTimeMs(),
                result.getMemoryUsedKb(),
                result.getErrorMessage(),
                isHidden
        );
    }

    public Long getTestCaseId() {
        return testCaseId;
    }

    public void setTestCaseId(Long testCaseId) {
        this.testCaseId = testCaseId;
    }

    public TestCaseResultStatus getStatus() {
        return status;
    }

    public void setStatus(TestCaseResultStatus status) {
        this.status = status;
    }

    public String getActualOutput() {
        return actualOutput;
    }

    public void setActualOutput(String actualOutput) {
        this.actualOutput = actualOutput;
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

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }

    public boolean isHidden() {
        return hidden;
    }

    public void setHidden(boolean hidden) {
        this.hidden = hidden;
    }
}
