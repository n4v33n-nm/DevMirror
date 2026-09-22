package com.devmirror.controller;

import com.devmirror.dto.CreateDeveloperProfileRequest;
import com.devmirror.dto.DeveloperProfileResponse;
import com.devmirror.dto.UpdateDeveloperProfileRequest;
import com.devmirror.service.DeveloperProfileService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST controller for developer profile operations.
 * Enforces JWT authentication and binds all operations to the authenticated caller's identity.
 */
@RestController
@RequestMapping({"/api/profile", "/api/v1/profile"})
public class DeveloperProfileController {

    private final DeveloperProfileService developerProfileService;

    public DeveloperProfileController(DeveloperProfileService developerProfileService) {
        this.developerProfileService = developerProfileService;
    }

    /**
     * Creates a developer profile for the currently authenticated user.
     * Identity is extracted exclusively from the authenticated SecurityContext / JWT.
     *
     * @param request     Validated profile creation payload
     * @param userDetails Authenticated user details from SecurityContext
     * @return HTTP 201 Created with DeveloperProfileResponse
     */
    @PostMapping
    public ResponseEntity<DeveloperProfileResponse> createProfile(
            @Valid @RequestBody CreateDeveloperProfileRequest request,
            @AuthenticationPrincipal UserDetails userDetails,
            Authentication authentication
    ) {
        String email = resolveAuthenticatedEmail(userDetails, authentication);
        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        DeveloperProfileResponse response = developerProfileService.createProfile(email, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Retrieves the developer profile of the currently authenticated user.
     *
     * @param userDetails Authenticated user details from SecurityContext
     * @return HTTP 200 OK with DeveloperProfileResponse
     */
    @GetMapping
    public ResponseEntity<DeveloperProfileResponse> getProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            Authentication authentication
    ) {
        String email = resolveAuthenticatedEmail(userDetails, authentication);
        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        DeveloperProfileResponse response = developerProfileService.getProfile(email);
        return ResponseEntity.ok(response);
    }

    /**
     * Updates the developer profile of the currently authenticated user.
     *
     * @param request     Validated profile update payload
     * @param userDetails Authenticated user details from SecurityContext
     * @return HTTP 200 OK with updated DeveloperProfileResponse
     */
    @PutMapping
    public ResponseEntity<DeveloperProfileResponse> updateProfile(
            @Valid @RequestBody UpdateDeveloperProfileRequest request,
            @AuthenticationPrincipal UserDetails userDetails,
            Authentication authentication
    ) {
        String email = resolveAuthenticatedEmail(userDetails, authentication);
        if (email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        DeveloperProfileResponse response = developerProfileService.updateProfile(email, request);
        return ResponseEntity.ok(response);
    }

    private String resolveAuthenticatedEmail(UserDetails userDetails, Authentication authentication) {
        if (userDetails != null && userDetails.getUsername() != null) {
            return userDetails.getUsername();
        }
        if (authentication != null && authentication.isAuthenticated() && authentication.getName() != null) {
            return authentication.getName();
        }
        Authentication contextAuth = SecurityContextHolder.getContext().getAuthentication();
        if (contextAuth != null && contextAuth.isAuthenticated() && contextAuth.getName() != null) {
            return contextAuth.getName();
        }
        return null;
    }
}
