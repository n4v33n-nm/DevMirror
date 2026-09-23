package com.devmirror.dto;

/**
 * Data transfer object encapsulating high-level overall developer statistics.
 */
public class OverallStatsResponse {

    private long totalSubmissions;
    private long totalProblemsAttempted;
    private long totalProblemsSolved;
    private double acceptanceRate;
    private double averageAttemptsPerSolvedProblem;
    private double averageExecutionTimeMs;
    private double averageMemoryUsedKb;

    public OverallStatsResponse() {
    }

    public OverallStatsResponse(
            long totalSubmissions,
            long totalProblemsAttempted,
            long totalProblemsSolved,
            double acceptanceRate,
            double averageAttemptsPerSolvedProblem,
            double averageExecutionTimeMs,
            double averageMemoryUsedKb
    ) {
        this.totalSubmissions = totalSubmissions;
        this.totalProblemsAttempted = totalProblemsAttempted;
        this.totalProblemsSolved = totalProblemsSolved;
        this.acceptanceRate = acceptanceRate;
        this.averageAttemptsPerSolvedProblem = averageAttemptsPerSolvedProblem;
        this.averageExecutionTimeMs = averageExecutionTimeMs;
        this.averageMemoryUsedKb = averageMemoryUsedKb;
    }

    public long getTotalSubmissions() {
        return totalSubmissions;
    }

    public void setTotalSubmissions(long totalSubmissions) {
        this.totalSubmissions = totalSubmissions;
    }

    public long getTotalProblemsAttempted() {
        return totalProblemsAttempted;
    }

    public void setTotalProblemsAttempted(long totalProblemsAttempted) {
        this.totalProblemsAttempted = totalProblemsAttempted;
    }

    public long getTotalProblemsSolved() {
        return totalProblemsSolved;
    }

    public void setTotalProblemsSolved(long totalProblemsSolved) {
        this.totalProblemsSolved = totalProblemsSolved;
    }

    public double getAcceptanceRate() {
        return acceptanceRate;
    }

    public void setAcceptanceRate(double acceptanceRate) {
        this.acceptanceRate = acceptanceRate;
    }

    public double getAverageAttemptsPerSolvedProblem() {
        return averageAttemptsPerSolvedProblem;
    }

    public void setAverageAttemptsPerSolvedProblem(double averageAttemptsPerSolvedProblem) {
        this.averageAttemptsPerSolvedProblem = averageAttemptsPerSolvedProblem;
    }

    public double getAverageExecutionTimeMs() {
        return averageExecutionTimeMs;
    }

    public void setAverageExecutionTimeMs(double averageExecutionTimeMs) {
        this.averageExecutionTimeMs = averageExecutionTimeMs;
    }

    public double getAverageMemoryUsedKb() {
        return averageMemoryUsedKb;
    }

    public void setAverageMemoryUsedKb(double averageMemoryUsedKb) {
        this.averageMemoryUsedKb = averageMemoryUsedKb;
    }
}
