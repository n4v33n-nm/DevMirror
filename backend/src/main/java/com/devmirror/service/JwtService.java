package com.devmirror.service;

import com.devmirror.entity.User;
import org.springframework.security.core.userdetails.UserDetails;

/**
 * Service contract for JSON Web Token (JWT) generation, validation, and claims extraction.
 */
public interface JwtService {

    /**
     * Generates a signed JWT for the given user containing userId, email, and expiration.
     *
     * @param user Authenticated user entity
     * @return Compact serialized JWT string
     */
    String generateToken(User user);

    /**
     * Extracts the subject (email address) from the JWT.
     *
     * @param token JWT string
     * @return User email address
     */
    String extractEmail(String token);

    /**
     * Extracts the user's primary key ID from the JWT claims.
     *
     * @param token JWT string
     * @return User ID
     */
    Long extractUserId(String token);

    /**
     * Validates whether the token matches the user details and has not expired.
     *
     * @param token       JWT string
     * @param userDetails User details loaded from the database
     * @return true if valid, false otherwise
     */
    boolean isTokenValid(String token, UserDetails userDetails);
}
