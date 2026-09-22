package com.devmirror.service;

import com.devmirror.dto.LoginRequest;
import com.devmirror.dto.LoginResponse;
import com.devmirror.dto.RegisterRequest;

/**
 * Service contract for user authentication, registration, and credential operations.
 */
public interface AuthService {

    /**
     * Registers a new platform user with BCrypt-hashed password.
     *
     * @param request Validated registration payload containing name, email, and plain-text password
     */
    void register(RegisterRequest request);

    /**
     * Authenticates user credentials using BCrypt verification and issues a signed JWT token.
     *
     * @param request Validated login payload containing email and raw password
     * @return LoginResponse containing the signed JWT string
     */
    LoginResponse login(LoginRequest request);
}
