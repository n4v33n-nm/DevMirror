package com.devmirror.dto;

import com.devmirror.entity.TestCase;

/**
 * Data transfer object representing a problem test case.
 * Strictly guarantees that hidden test case expected outputs are never returned to normal clients.
 */
public class TestCaseResponse {

    private Long id;
    private Long problemId;
    private String input;
    private String expectedOutput;
    private boolean hidden;

    public TestCaseResponse() {
    }

    public TestCaseResponse(Long id, Long problemId, String input, String expectedOutput, boolean hidden) {
        this.id = id;
        this.problemId = problemId;
        this.input = input;
        this.expectedOutput = expectedOutput;
        this.hidden = hidden;
    }

    /**
     * Factory method creating a safe user-facing DTO from a {@link TestCase} entity.
     * If the test case is marked hidden, the expectedOutput is strictly nullified.
     */
    public static TestCaseResponse fromEntity(TestCase testCase) {
        if (testCase == null) {
            return null;
        }

        Long problemId = testCase.getProblem() != null ? testCase.getProblem().getId() : null;

        if (testCase.isHidden()) {
            return new TestCaseResponse(
                    testCase.getId(),
                    problemId,
                    null, // Mask input for hidden tests
                    null, // Never leak hidden expected output
                    true
            );
        }

        return new TestCaseResponse(
                testCase.getId(),
                problemId,
                testCase.getInput(),
                testCase.getExpectedOutput(),
                false
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getProblemId() {
        return problemId;
    }

    public void setProblemId(Long problemId) {
        this.problemId = problemId;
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

    public boolean isHidden() {
        return hidden;
    }

    public void setHidden(boolean hidden) {
        this.hidden = hidden;
    }
}
