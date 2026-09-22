package com.devmirror.execution;

/**
 * Data carrier representing an input/output test case for problem evaluation.
 * Does not expose sensitive host or internal system information.
 */
public class TestCasePayload {

    private String input;
    private String expectedOutput;

    public TestCasePayload() {
    }

    public TestCasePayload(String input, String expectedOutput) {
        this.input = input;
        this.expectedOutput = expectedOutput;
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
}
