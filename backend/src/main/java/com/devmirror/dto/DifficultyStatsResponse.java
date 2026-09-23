package com.devmirror.dto;

/**
 * Data transfer object representing problem-solving statistics for a difficulty tier (EASY, MEDIUM, HARD).
 */
public class DifficultyStatsResponse {

    private String difficulty;
    private long attempted;
    private long solved;
    private double acceptanceRate;
    private long totalProblems;

    public DifficultyStatsResponse() {
    }

    public DifficultyStatsResponse(String difficulty, long attempted, long solved, double acceptanceRate, long totalProblems) {
        this.difficulty = difficulty;
        this.attempted = attempted;
        this.solved = solved;
        this.acceptanceRate = acceptanceRate;
        this.totalProblems = totalProblems;
    }

    public static DifficultyStatsResponse of(String difficulty, long attempted, long solved, long totalProblems) {
        double acceptanceRate = attempted > 0
                ? Math.round(((double) solved / attempted) * 1000.0) / 10.0
                : 0.0;
        return new DifficultyStatsResponse(difficulty, attempted, solved, acceptanceRate, totalProblems);
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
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
