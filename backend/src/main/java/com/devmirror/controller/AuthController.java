package com.devmirror.controller;

import com.devmirror.dto.ApiResponse;
import com.devmirror.dto.LoginRequest;
import com.devmirror.dto.LoginResponse;
import com.devmirror.dto.RegisterRequest;
import com.devmirror.entity.User;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * REST controller for authentication endpoints: registration, login, and user identity.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, UserRepository userRepository) {
        this.authService = authService;
        this.userRepository = userRepository;
    }

    /**
     * Public endpoint to register a new user account.
     * Maps to POST /api/auth/register.
     *
     * @param request Validated registration request body
     * @return HTTP 201 Created with success message
     */
    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@Valid @RequestBody RegisterRequest request) {
        authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Collections.singletonMap("message", "User registered successfully"));
    }

    /**
     * Public endpoint to authenticate user credentials and issue a signed JWT.
     * Maps to POST /api/auth/login.
     *
     * @param request Validated login credentials (email and password)
     * @return HTTP 200 OK with LoginResponse enclosing the JWT token
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Protected endpoint returning the profile of the currently authenticated user.
     * Requires a valid Bearer JWT.
     * Maps to GET /api/auth/me.
     *
     * @param userDetails Authenticated user identity from SecurityContext
     * @return HTTP 200 OK with authenticated user profile, or HTTP 401 if unauthorized
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCurrentUser(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User profile not found"));

        Map<String, Object> profile = new LinkedHashMap<>();
        profile.put("id", user.getId());
        profile.put("name", user.getName());
        profile.put("email", user.getEmail());
        profile.put("createdAt", user.getCreatedAt());

        return ResponseEntity.ok(ApiResponse.success("Authenticated user retrieved", profile));
    }
}
