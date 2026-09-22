package com.devmirror.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Request payload for updating an existing developer profile.
 */
public class UpdateDeveloperProfileRequest {

    @NotBlank(message = "Primary language is required")
    @Size(max = 50, message = "Primary language must not exceed 50 characters")
    private String primaryLanguage;

    @NotBlank(message = "Experience level is required")
    @Size(max = 50, message = "Experience level must not exceed 50 characters")
    private String experienceLevel;

    @Size(max = 1000, message = "Bio must not exceed 1000 characters")
    private String bio;

    @Size(max = 100, message = "GitHub username must not exceed 100 characters")
    private String githubUsername;

    public UpdateDeveloperProfileRequest() {
    }

    public UpdateDeveloperProfileRequest(String primaryLanguage, String experienceLevel, String bio, String githubUsername) {
        this.primaryLanguage = primaryLanguage;
        this.experienceLevel = experienceLevel;
        this.bio = bio;
        this.githubUsername = githubUsername;
    }

    public String getPrimaryLanguage() {
        return primaryLanguage;
    }

    public void setPrimaryLanguage(String primaryLanguage) {
        this.primaryLanguage = primaryLanguage;
    }

    public String getExperienceLevel() {
        return experienceLevel;
    }

    public void setExperienceLevel(String experienceLevel) {
        this.experienceLevel = experienceLevel;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getGithubUsername() {
        return githubUsername;
    }

    public void setGithubUsername(String githubUsername) {
        this.githubUsername = githubUsername;
    }
}
