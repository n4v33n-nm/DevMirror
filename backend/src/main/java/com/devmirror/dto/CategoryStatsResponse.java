package com.devmirror.dto;

/**
 * Data transfer object representing problem-solving statistics for an algorithmic category.
 */
public class CategoryStatsResponse {

    private String category;
    private long attempted;
    private long solved;
    private double acceptanceRate;
    private long totalProblems;

    public CategoryStatsResponse() {
    }

    public CategoryStatsResponse(String category, long attempted, long solved, double acceptanceRate, long totalProblems) {
        this.category = category;
        this.attempted = attempted;
        this.solved = solved;
        this.acceptanceRate = acceptanceRate;
        this.totalProblems = totalProblems;
    }

    public static CategoryStatsResponse of(String category, long attempted, long solved, long totalProblems) {
        double acceptanceRate = attempted > 0
                ? Math.round(((double) solved / attempted) * 1000.0) / 10.0
                : 0.0;
        return new CategoryStatsResponse(category, attempted, solved, acceptanceRate, totalProblems);
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public long getAttempted() {
        return attempted;
    }

    public void setAttempted(long attempted) {
        this.attempted = attempted;
    }

    public long getSolved() {
        return solved;
    }

    public void setSolved(long solved) {
        this.solved = solved;
    }

    public double getAcceptanceRate() {
        return acceptanceRate;
    }

    public void setAcceptanceRate(double acceptanceRate) {
        this.acceptanceRate = acceptanceRate;
    }

    public long getTotalProblems() {
        return totalProblems;
    }

    public void setTotalProblems(long totalProblems) {
        this.totalProblems = totalProblems;
    }
}
