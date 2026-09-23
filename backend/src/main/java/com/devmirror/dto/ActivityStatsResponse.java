package com.devmirror.dto;

/**
 * Data transfer object encapsulating user coding activity across different time windows.
 */
public class ActivityStatsResponse {

    private long submissionsToday;
    private long submissionsThisWeek;
    private long submissionsThisMonth;
    private long problemsSolvedToday;
    private long problemsSolvedThisWeek;
    private long problemsSolvedThisMonth;

    public ActivityStatsResponse() {
    }

    public ActivityStatsResponse(
            long submissionsToday,
            long submissionsThisWeek,
            long submissionsThisMonth,
            long problemsSolvedToday,
            long problemsSolvedThisWeek,
            long problemsSolvedThisMonth
    ) {
        this.submissionsToday = submissionsToday;
        this.submissionsThisWeek = submissionsThisWeek;
        this.submissionsThisMonth = submissionsThisMonth;
        this.problemsSolvedToday = problemsSolvedToday;
        this.problemsSolvedThisWeek = problemsSolvedThisWeek;
        this.problemsSolvedThisMonth = problemsSolvedThisMonth;
    }

    public long getSubmissionsToday() {
        return submissionsToday;
    }

    public void setSubmissionsToday(long submissionsToday) {
        this.submissionsToday = submissionsToday;
    }

    public long getSubmissionsThisWeek() {
        return submissionsThisWeek;
    }

    public void setSubmissionsThisWeek(long submissionsThisWeek) {
        this.submissionsThisWeek = submissionsThisWeek;
    }

    public long getSubmissionsThisMonth() {
        return submissionsThisMonth;
    }

    public void setSubmissionsThisMonth(long submissionsThisMonth) {
        this.submissionsThisMonth = submissionsThisMonth;
    }

    public long getProblemsSolvedToday() {
        return problemsSolvedToday;
    }

    public void setProblemsSolvedToday(long problemsSolvedToday) {
        this.problemsSolvedToday = problemsSolvedToday;
    }

    public long getProblemsSolvedThisWeek() {
        return problemsSolvedThisWeek;
    }

    public void setProblemsSolvedThisWeek(long problemsSolvedThisWeek) {
        this.problemsSolvedThisWeek = problemsSolvedThisWeek;
    }

    public long getProblemsSolvedThisMonth() {
        return problemsSolvedThisMonth;
    }

    public void setProblemsSolvedThisMonth(long problemsSolvedThisMonth) {
        this.problemsSolvedThisMonth = problemsSolvedThisMonth;
    }
}
