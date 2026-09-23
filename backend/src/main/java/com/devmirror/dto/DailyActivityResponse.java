package com.devmirror.dto;

/**
 * Data transfer object representing user submissions and solved challenges for a specific calendar date.
 */
public class DailyActivityResponse {

    private String date;
    private long submissions;
    private long solved;

    public DailyActivityResponse() {
    }

    public DailyActivityResponse(String date, long submissions, long solved) {
        this.date = date;
        this.submissions = submissions;
        this.solved = solved;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public long getSubmissions() {
        return submissions;
    }

    public void setSubmissions(long submissions) {
        this.submissions = submissions;
    }

    public long getSolved() {
        return solved;
    }

    public void setSolved(long solved) {
        this.solved = solved;
    }
}
