package com.devmirror.controller;

import com.devmirror.dto.UserResponse;
import com.devmirror.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for user profile management.
 * Provides protected endpoints requiring valid JWT authentication.
 */
@RestController
@RequestMapping({"/api/users", "/api/v1/users"})
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    /**
     * Protected endpoint returning the profile of the currently authenticated user.
     * Requires a valid Bearer JWT.
     * Maps to GET /api/users/me and GET /api/v1/users/me.
     *
     * @param userDetails Authenticated user identity from Spring Security's SecurityContext
     * @param authentication Current Authentication object
     * @return HTTP 200 OK with safe user information (id, name, email, createdAt),
     *         or HTTP 401 Unauthorized if unauthenticated
     */
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(
            @AuthenticationPrincipal UserDetails userDetails,
            Authentication authentication
    ) {
        String email = null;

        if (userDetails != null && userDetails.getUsername() != null) {
            email = userDetails.getUsername();
        } else if (authentication != null && authentication.isAuthenticated() && authentication.getName() != null) {
            email = authentication.getName();
        } else {
            Authentication contextAuth = SecurityContextHolder.getContext().getAuthentication();
            if (contextAuth != null && contextAuth.isAuthenticated() && contextAuth.getName() != null) {
                email = contextAuth.getName();
            }
        }

        if (email == null || email.isBlank() || "anonymousUser".equalsIgnoreCase(email)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        UserResponse response = userService.getCurrentUserProfile(email);
        return ResponseEntity.ok(response);
    }
}
