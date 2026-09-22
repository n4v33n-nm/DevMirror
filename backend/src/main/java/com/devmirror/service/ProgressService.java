package com.devmirror.service;

import com.devmirror.dto.UserProgressResponse;

/**
 * Service contract for calculating user problem solving progress, metrics, and activity.
 */
public interface ProgressService {

    /**
     * Aggregates and calculates problem solving progress, category statistics,
     * acceptance rate, and recent activity for the given user.
     *
     * @param userEmail email of authenticated user
     * @return populated UserProgressResponse
     */
    UserProgressResponse getUserProgress(String userEmail);
}
