package com.devmirror.dto;

import com.devmirror.entity.SubmissionTestCaseResult;
import com.devmirror.entity.TestCaseResultStatus;

/**
 * Data transfer object representing the result of evaluating a single test case.
 * Does not expose sensitive host details or hidden test expected outputs.
 */
public class SubmissionTestCaseResultResponse {

    private Integer testCaseNumber;
    private Long testCaseId;
    private TestCaseResultStatus status;
    private String input;
    private String actualOutput;
    private String expectedOutput;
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
        this(null, testCaseId, status, null, actualOutput, null, executionTimeMs, memoryUsedKb, errorMessage, hidden);
    }

    public SubmissionTestCaseResultResponse(
            Integer testCaseNumber,
            Long testCaseId,
            TestCaseResultStatus status,
            String input,
            String actualOutput,
            String expectedOutput,
            Long executionTimeMs,
            Long memoryUsedKb,
            String errorMessage,
            boolean hidden
    ) {
        this.testCaseNumber = testCaseNumber;
        this.testCaseId = testCaseId;
        this.status = status;
        this.input = input;
        this.actualOutput = actualOutput;
        this.expectedOutput = expectedOutput;
        this.executionTimeMs = executionTimeMs;
        this.memoryUsedKb = memoryUsedKb;
        this.errorMessage = errorMessage;
        this.hidden = hidden;
    }

    public static SubmissionTestCaseResultResponse fromEntity(SubmissionTestCaseResult result) {
        return fromEntity(result, null);
    }

    public static SubmissionTestCaseResultResponse fromEntity(SubmissionTestCaseResult result, Integer testCaseNumber) {
        if (result == null) {
            return null;
        }

        boolean isHidden = result.getTestCase() != null && result.getTestCase().isHidden();
        Long testCaseId = result.getTestCase() != null ? result.getTestCase().getId() : null;
        String input = isHidden ? "..." : (result.getTestCase() != null ? result.getTestCase().getInput() : null);
        String expectedOutput = isHidden ? null : (result.getTestCase() != null ? result.getTestCase().getExpectedOutput() : null);

        return new SubmissionTestCaseResultResponse(
                testCaseNumber,
                testCaseId,
                result.getStatus(),
                input,
                result.getActualOutput(),
                expectedOutput,
                result.getExecutionTimeMs(),
                result.getMemoryUsedKb(),
                result.getErrorMessage(),
                isHidden
        );
    }

    public Integer getTestCaseNumber() {
        return testCaseNumber;
    }

    public void setTestCaseNumber(Integer testCaseNumber) {
        this.testCaseNumber = testCaseNumber;
    }

    public Long getTestCaseId() {
        return testCaseId;
    }

    public void setTestCaseId(Long testCaseId) {
        this.testCaseId = testCaseId;
    }

    public String getInput() {
        return input;
    }

    public void setInput(String input) {
        this.input = input;
    }

    public String getExpectedOutput() {
        return expectedOutput;
    }

    public void setExpectedOutput(String expectedOutput) {
        this.expectedOutput = expectedOutput;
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
