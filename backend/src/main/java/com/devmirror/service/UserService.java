package com.devmirror.service;

import com.devmirror.dto.UserResponse;

/**
 * Service contract for user profile retrieval and management operations.
 */
public interface UserService {

    /**
     * Retrieves the profile information for the authenticated user by email.
     *
     * @param email Authenticated user's email address
     * @return UserResponse containing safe user fields
     */
    UserResponse getCurrentUserProfile(String email);
}
