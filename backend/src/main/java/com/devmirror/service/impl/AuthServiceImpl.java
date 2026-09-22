package com.devmirror.service.impl;

import com.devmirror.dto.LoginRequest;
import com.devmirror.dto.LoginResponse;
import com.devmirror.dto.RegisterRequest;
import com.devmirror.entity.User;
import com.devmirror.exception.EmailAlreadyExistsException;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.AuthService;
import com.devmirror.service.JwtService;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Implementation of {@link AuthService} managing user onboarding, credential verification, and JWT issuance.
 */
@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    @Transactional
    public void register(RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        // 1. Verify email uniqueness
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new EmailAlreadyExistsException("Email '" + normalizedEmail + "' is already registered");
        }

        // 2. Hash password securely using BCrypt - never store raw passwords
        String hashedPassword = passwordEncoder.encode(request.getPassword());

        // 3. Create and persist the user entity
        User user = new User(
                request.getName().trim(),
                normalizedEmail,
                hashedPassword
        );

        userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        // 1. Look up user by email from PostgreSQL
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));

        // 2. Verify submitted password against stored BCrypt hash (never compare plain-text)
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        // 3. Generate signed JWT containing user claims
        String token = jwtService.generateToken(user);

        return new LoginResponse(token);
    }
}
