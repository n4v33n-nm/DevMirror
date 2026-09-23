package com.devmirror.service;

import com.devmirror.dto.DeveloperAnalyticsResponse;

/**
 * Service interface for computing real, database-driven developer analytics.
 */
public interface AnalyticsService {

    /**
     * Compute comprehensive developer analytics for the authenticated user.
     * All metrics are strictly derived from live database submission records.
     *
     * @param userEmail the authenticated user's email
     * @return populated developer analytics response
     */
    DeveloperAnalyticsResponse getAnalytics(String userEmail);
}
