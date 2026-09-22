package com.devmirror.service;

import com.devmirror.dto.CreateDeveloperProfileRequest;
import com.devmirror.dto.DeveloperProfileResponse;
import com.devmirror.dto.UpdateDeveloperProfileRequest;

/**
 * Service contract for developer profile operations.
 */
public interface DeveloperProfileService {

    /**
     * Creates a new developer profile for the authenticated user.
     *
     * @param userEmail Email of the authenticated user
     * @param request   Validated profile creation payload
     * @return DeveloperProfileResponse containing safe profile attributes
     */
    DeveloperProfileResponse createProfile(String userEmail, CreateDeveloperProfileRequest request);

    /**
     * Retrieves the developer profile for the authenticated user.
     *
     * @param userEmail Email of the authenticated user
     * @return DeveloperProfileResponse containing safe profile attributes
     */
    DeveloperProfileResponse getProfile(String userEmail);

    /**
     * Updates an existing developer profile for the authenticated user.
     *
     * @param userEmail Email of the authenticated user
     * @param request   Validated profile update payload
     * @return DeveloperProfileResponse containing updated safe profile attributes
     */
    DeveloperProfileResponse updateProfile(String userEmail, UpdateDeveloperProfileRequest request);
}
