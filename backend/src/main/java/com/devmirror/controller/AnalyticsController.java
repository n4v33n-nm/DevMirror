package com.devmirror.controller;

import com.devmirror.dto.DeveloperAnalyticsResponse;
import com.devmirror.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

/**
 * REST controller providing developer analytics for authenticated users.
 * All statistics are computed from real submission records scoped to the authenticated principal.
 */
@RestController
@RequestMapping({"/api/analytics", "/api/v1/analytics"})
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    /**
     * Retrieve complete developer analytics for the authenticated user.
     * The user identity is strictly determined from the security principal.
     *
     * @param principal authenticated user principal
     * @return full developer analytics payload
     */
    @GetMapping
    public ResponseEntity<DeveloperAnalyticsResponse> getAnalytics(Principal principal) {
        DeveloperAnalyticsResponse analytics = analyticsService.getAnalytics(principal.getName());
        return ResponseEntity.ok(analytics);
    }
}
