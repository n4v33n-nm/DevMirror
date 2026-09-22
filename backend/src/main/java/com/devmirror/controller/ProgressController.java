package com.devmirror.controller;

import com.devmirror.dto.UserProgressResponse;
import com.devmirror.service.ProgressService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

/**
 * Controller exposing progress and performance analytics for authenticated users.
 * All statistics are calculated directly from live database submissions.
 */
@RestController
@RequestMapping({"/api/progress", "/api/v1/progress"})
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    /**
     * Retrieve aggregate problem-solving progress and metrics for the authenticated user.
     *
     * @param principal authenticated user principal
     * @return aggregate progress statistics
     */
    @GetMapping
    public ResponseEntity<UserProgressResponse> getProgress(Principal principal) {
        UserProgressResponse progress = progressService.getUserProgress(principal.getName());
        return ResponseEntity.ok(progress);
    }
}
