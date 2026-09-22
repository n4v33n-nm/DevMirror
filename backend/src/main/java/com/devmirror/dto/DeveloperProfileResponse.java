package com.devmirror.dto;

import com.devmirror.entity.DeveloperProfile;
import com.devmirror.entity.User;

import java.time.LocalDateTime;

/**
 * Sanitized response payload representing a developer profile.
 * Merges profile attributes with non-sensitive user attributes (id, name, email).
 * Strictly excludes passwords, password hashes, and security secrets.
 */
public class DeveloperProfileResponse {

    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String primaryLanguage;
    private String experienceLevel;
    private String bio;
    private String githubUsername;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public DeveloperProfileResponse() {
    }

    public DeveloperProfileResponse(
            Long id,
            Long userId,
            String name,
            String email,
            String primaryLanguage,
            String experienceLevel,
            String bio,
            String githubUsername,
            LocalDateTime createdAt,
            LocalDateTime updatedAt
    ) {
        this.id = id;
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.primaryLanguage = primaryLanguage;
        this.experienceLevel = experienceLevel;
        this.bio = bio;
        this.githubUsername = githubUsername;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Factory method mapping from {@link DeveloperProfile} entity to {@link DeveloperProfileResponse}.
     *
     * @param profile DeveloperProfile entity
     * @return Sanitized DeveloperProfileResponse
     */
    public static DeveloperProfileResponse fromProfile(DeveloperProfile profile) {
        if (profile == null) {
            return null;
        }

        User user = profile.getUser();
        Long userId = user != null ? user.getId() : null;
        String name = user != null ? user.getName() : null;
        String email = user != null ? user.getEmail() : null;

        return new DeveloperProfileResponse(
                profile.getId(),
                userId,
                name,
                email,
                profile.getPrimaryLanguage(),
                profile.getExperienceLevel(),
                profile.getBio(),
                profile.getGithubUsername(),
                profile.getCreatedAt(),
                profile.getUpdatedAt()
        );
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
