package com.devmirror.controller;

import com.devmirror.entity.User;
import com.devmirror.repository.UserRepository;
import com.jayway.jsonpath.JsonPath;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Date;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Automated integration tests for the protected GET /api/users/me endpoint.
 * Verifies JWT authentication, identity extraction from SecurityContext,
 * database lookup from PostgreSQL, and safe information rendering without credential leakage.
 */
@SpringBootTest
@AutoConfigureMockMvc
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired(required = false)
    private com.devmirror.repository.DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${app.jwt.secret}")
    private String jwtSecret;

    @BeforeEach
    void setUp() {
        if (developerProfileRepository != null) {
            developerProfileRepository.deleteAll();
        }
        userRepository.deleteAll();
    }

    private String createExpiredToken(String email) {
        try {
            byte[] secretBytes = jwtSecret.getBytes(StandardCharsets.UTF_8);
            MessageDigest sha256 = MessageDigest.getInstance("SHA-256");
            byte[] keyBytes = sha256.digest(secretBytes);
            SecretKey key = Keys.hmacShaKeyFor(keyBytes);

            Date now = new Date();
            Date expired = new Date(now.getTime() - 60000);

            return Jwts.builder()
                    .subject(email)
                    .issuedAt(new Date(now.getTime() - 120000))
                    .expiration(expired)
                    .signWith(key)
                    .compact();
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to create expired test token", ex);
        }
    }

    // =========================================================================
    // Missing JWT Tests
    // =========================================================================

    @Test
    @DisplayName("GET /api/users/me returns 401 Unauthorized when Authorization header is missing")
    @SuppressWarnings("null")
    void shouldReturnUnauthorizedWhenJwtIsMissing() throws Exception {
        mockMvc.perform(get("/api/users/me")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/users/me returns 401 Unauthorized when Bearer scheme is missing")
    @SuppressWarnings("null")
    void shouldReturnUnauthorizedWhenBearerSchemeMissing() throws Exception {
        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "NotBearer someTokenValue")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    // =========================================================================
    // Invalid / Expired JWT Tests
    // =========================================================================

    @Test
    @DisplayName("GET /api/users/me returns 401 Unauthorized when JWT is malformed or invalid")
    @SuppressWarnings("null")
    void shouldReturnUnauthorizedWhenJwtIsInvalid() throws Exception {
        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer invalid.jwt.signature")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/users/me returns 401 Unauthorized when JWT is expired")
    @SuppressWarnings("null")
    void shouldReturnUnauthorizedWhenJwtIsExpired() throws Exception {
        User user = new User("Jane Expired", "expired@example.com", passwordEncoder.encode("Pass@1234"));
        userRepository.save(user);

        String expiredToken = createExpiredToken("expired@example.com");

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + expiredToken)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    // =========================================================================
    // Valid JWT Tests & Safe Data Assertions
    // =========================================================================

    @Test
    @DisplayName("GET /api/users/me returns 200 OK and safe user information with valid JWT from /api/auth/login")
    @SuppressWarnings("null")
    void shouldReturnSafeUserProfileWithValidJwtFromLogin() throws Exception {
        // 1. Arrange: Persist user in database
        User user = new User("Alice Developer", "alice@example.com", passwordEncoder.encode("SecurePass123!"));
        user = userRepository.save(user);

        // 2. Act: Login to acquire legitimate signed JWT
        String loginPayload = """
                {
                    "email": "alice@example.com",
                    "password": "SecurePass123!"
                }
                """;

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isString())
                .andReturn();

        String token = JsonPath.read(loginResult.getResponse().getContentAsString(), "$.token");
        assertThat(token).isNotBlank();

        // 3. Act & Assert: Call protected GET /api/users/me with Bearer JWT
        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                // Verify only safe user information is returned
                .andExpect(jsonPath("$.id").value(user.getId()))
                .andExpect(jsonPath("$.name").value("Alice Developer"))
                .andExpect(jsonPath("$.email").value("alice@example.com"))
                .andExpect(jsonPath("$.createdAt").exists())
                // Strict negative checks: NEVER return password, hash, or secret
                .andExpect(jsonPath("$.password").doesNotExist())
                .andExpect(jsonPath("$.passwordHash").doesNotExist())
                .andExpect(jsonPath("$.jwtSecret").doesNotExist());
    }

    @Test
    @DisplayName("GET /api/v1/users/me also returns 200 OK with valid JWT via v1 route alias")
    @SuppressWarnings("null")
    void shouldReturnSafeUserProfileWithV1RouteAlias() throws Exception {
        User user = new User("Bob Coder", "bob@example.com", passwordEncoder.encode("BobPassword456!"));
        user = userRepository.save(user);

        String loginPayload = """
                {
                    "email": "bob@example.com",
                    "password": "BobPassword456!"
                }
                """;

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andReturn();

        String token = JsonPath.read(loginResult.getResponse().getContentAsString(), "$.token");

        mockMvc.perform(get("/api/v1/users/me")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(user.getId()))
                .andExpect(jsonPath("$.name").value("Bob Coder"))
                .andExpect(jsonPath("$.email").value("bob@example.com"))
                .andExpect(jsonPath("$.createdAt").exists())
                .andExpect(jsonPath("$.password").doesNotExist())
                .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }
}
