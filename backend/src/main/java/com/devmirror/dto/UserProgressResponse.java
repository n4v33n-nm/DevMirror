package com.devmirror.dto;

import java.util.ArrayList;
import java.util.List;

/**
 * Data transfer object aggregating authenticated user's solving progress, performance, and recent activity.
 * Eliminates all hardcoded dashboard placeholders and provides real data.
 */
public class UserProgressResponse {

    private int totalSolved;
    private int totalProblems;
    private double acceptanceRate;
    private int totalSubmissions;
    private int acceptedSubmissions;

    private int easySolved;
    private int easyTotal;
    private int mediumSolved;
    private int mediumTotal;
    private int hardSolved;
    private int hardTotal;

    private List<CategoryProgressResponse> categoryProgress = new ArrayList<>();
    private List<SubmissionResponse> recentSubmissions = new ArrayList<>();
    private List<String> recentSolvedProblems = new ArrayList<>();
    private int currentStreak;

    public UserProgressResponse() {
    }

    public int getTotalSolved() {
        return totalSolved;
    }

    public void setTotalSolved(int totalSolved) {
        this.totalSolved = totalSolved;
    }

    public int getTotalProblems() {
        return totalProblems;
    }

    public void setTotalProblems(int totalProblems) {
        this.totalProblems = totalProblems;
    }

    public double getAcceptanceRate() {
        return acceptanceRate;
    }

    public void setAcceptanceRate(double acceptanceRate) {
        this.acceptanceRate = acceptanceRate;
    }

    public int getTotalSubmissions() {
        return totalSubmissions;
    }

    public void setTotalSubmissions(int totalSubmissions) {
        this.totalSubmissions = totalSubmissions;
    }

    public int getAcceptedSubmissions() {
        return acceptedSubmissions;
    }

    public void setAcceptedSubmissions(int acceptedSubmissions) {
        this.acceptedSubmissions = acceptedSubmissions;
    }

    public int getEasySolved() {
        return easySolved;
    }

    public void setEasySolved(int easySolved) {
        this.easySolved = easySolved;
    }

    public int getEasyTotal() {
        return easyTotal;
    }

    public void setEasyTotal(int easyTotal) {
        this.easyTotal = easyTotal;
    }

    public int getMediumSolved() {
        return mediumSolved;
    }

    public void setMediumSolved(int mediumSolved) {
        this.mediumSolved = mediumSolved;
    }

    public int getMediumTotal() {
        return mediumTotal;
    }

    public void setMediumTotal(int mediumTotal) {
        this.mediumTotal = mediumTotal;
    }

    public int getHardSolved() {
        return hardSolved;
    }

    public void setHardSolved(int hardSolved) {
        this.hardSolved = hardSolved;
    }

    public int getHardTotal() {
        return hardTotal;
    }

    public void setHardTotal(int hardTotal) {
        this.hardTotal = hardTotal;
    }

    public List<CategoryProgressResponse> getCategoryProgress() {
        return categoryProgress;
    }

    public void setCategoryProgress(List<CategoryProgressResponse> categoryProgress) {
        this.categoryProgress = categoryProgress != null ? categoryProgress : new ArrayList<>();
    }

    public List<SubmissionResponse> getRecentSubmissions() {
        return recentSubmissions;
    }

    public void setRecentSubmissions(List<SubmissionResponse> recentSubmissions) {
        this.recentSubmissions = recentSubmissions != null ? recentSubmissions : new ArrayList<>();
    }

    public List<String> getRecentSolvedProblems() {
        return recentSolvedProblems;
    }

    public void setRecentSolvedProblems(List<String> recentSolvedProblems) {
        this.recentSolvedProblems = recentSolvedProblems != null ? recentSolvedProblems : new ArrayList<>();
    }

    public int getCurrentStreak() {
        return currentStreak;
    }

    public void setCurrentStreak(int currentStreak) {
        this.currentStreak = currentStreak;
    }
}
