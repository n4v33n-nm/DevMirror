package com.devmirror.dto;

import java.util.ArrayList;
import java.util.List;

/**
 * Top-level composite response DTO for developer analytics.
 * Combines overall metrics, difficulty tiers, category mastery, submission outcomes,
 * activity windows, streaks, and daily timelines.
 */
public class DeveloperAnalyticsResponse {

    private OverallStatsResponse overall;
    private List<DifficultyStatsResponse> difficulty = new ArrayList<>();
    private List<CategoryStatsResponse> categories = new ArrayList<>();
    private List<SubmissionOutcomeResponse> submissionOutcomes = new ArrayList<>();
    private ActivityStatsResponse activity;
    private StreakStatsResponse streak;
    private List<DailyActivityResponse> weeklyActivity = new ArrayList<>();

    public DeveloperAnalyticsResponse() {
    }

    public DeveloperAnalyticsResponse(
            OverallStatsResponse overall,
            List<DifficultyStatsResponse> difficulty,
            List<CategoryStatsResponse> categories,
            List<SubmissionOutcomeResponse> submissionOutcomes,
            ActivityStatsResponse activity,
            StreakStatsResponse streak,
            List<DailyActivityResponse> weeklyActivity
    ) {
        this.overall = overall;
        this.difficulty = difficulty;
        this.categories = categories;
        this.submissionOutcomes = submissionOutcomes;
        this.activity = activity;
        this.streak = streak;
        this.weeklyActivity = weeklyActivity;
    }

    public OverallStatsResponse getOverall() {
        return overall;
    }

    public void setOverall(OverallStatsResponse overall) {
        this.overall = overall;
    }

    public List<DifficultyStatsResponse> getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(List<DifficultyStatsResponse> difficulty) {
        this.difficulty = difficulty;
    }

    public List<CategoryStatsResponse> getCategories() {
        return categories;
    }

    public void setCategories(List<CategoryStatsResponse> categories) {
        this.categories = categories;
    }

    public List<SubmissionOutcomeResponse> getSubmissionOutcomes() {
        return submissionOutcomes;
    }

    public void setSubmissionOutcomes(List<SubmissionOutcomeResponse> submissionOutcomes) {
        this.submissionOutcomes = submissionOutcomes;
    }

    public ActivityStatsResponse getActivity() {
        return activity;
    }

    public void setActivity(ActivityStatsResponse activity) {
        this.activity = activity;
    }

    public StreakStatsResponse getStreak() {
        return streak;
    }

    public void setStreak(StreakStatsResponse streak) {
        this.streak = streak;
    }

    public List<DailyActivityResponse> getWeeklyActivity() {
        return weeklyActivity;
    }

    public void setWeeklyActivity(List<DailyActivityResponse> weeklyActivity) {
        this.weeklyActivity = weeklyActivity;
    }
}
