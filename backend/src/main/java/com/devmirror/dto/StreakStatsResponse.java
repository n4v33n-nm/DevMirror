package com.devmirror.dto;

/**
 * Data transfer object encapsulating coding streak information.
 */
public class StreakStatsResponse {

    private int currentStreak;
    private int longestStreak;

    public StreakStatsResponse() {
    }

    public StreakStatsResponse(int currentStreak, int longestStreak) {
        this.currentStreak = currentStreak;
        this.longestStreak = longestStreak;
    }

    public int getCurrentStreak() {
        return currentStreak;
    }

    public void setCurrentStreak(int currentStreak) {
        this.currentStreak = currentStreak;
    }

    public int getLongestStreak() {
        return longestStreak;
    }

    public void setLongestStreak(int longestStreak) {
        this.longestStreak = longestStreak;
    }
}
