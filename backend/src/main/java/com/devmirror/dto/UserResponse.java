package com.devmirror.dto;

import com.devmirror.entity.User;

import java.time.LocalDateTime;

/**
 * Safe Data Transfer Object representing the authenticated user's profile.
 * Strictly exposes non-sensitive attributes only (id, name, email, createdAt).
 * Never exposes passwords, password hashes, or token secrets.
 */
public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private LocalDateTime createdAt;

    public UserResponse() {
    }

    public UserResponse(Long id, String name, String email, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.createdAt = createdAt;
    }

    /**
     * Factory method to map from JPA User entity to safe UserResponse DTO.
     *
     * @param user User entity from PostgreSQL
     * @return Sanitized UserResponse instance
     */
    public static UserResponse fromUser(User user) {
        if (user == null) {
            return null;
        }
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
