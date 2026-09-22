package com.devmirror.controller;

import com.devmirror.entity.User;
import com.devmirror.repository.UserRepository;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Integration tests for {@link AuthController}, user registration, login, and JWT security.
 */
@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired(required = false)
    private com.devmirror.repository.DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void setUp() {
        if (developerProfileRepository != null) {
            developerProfileRepository.deleteAll();
        }
        userRepository.deleteAll();
    }

    // =========================================================================
    // Registration Tests
    // =========================================================================

    @Test
    @DisplayName("POST /api/auth/register returns 201 Created and hashes password")
    @SuppressWarnings("null")
    void shouldRegisterUserSuccessfully() throws Exception {
        String payload = """
                {
                    "name": "Jane Developer",
                    "email": "jane@example.com",
                    "password": "strongPassword123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.message").value("User registered successfully"))
                .andExpect(jsonPath("$.password").doesNotExist());

        Optional<User> savedUserOpt = userRepository.findByEmail("jane@example.com");
        assertThat(savedUserOpt).isPresent();

        User savedUser = savedUserOpt.get();
        assertThat(savedUser.getName()).isEqualTo("Jane Developer");
        assertThat(savedUser.getPassword()).isNotEqualTo("strongPassword123");
        assertThat(passwordEncoder.matches("strongPassword123", savedUser.getPassword())).isTrue();
    }

    @Test
    @DisplayName("POST /api/auth/register returns 409 Conflict when email already exists")
    @SuppressWarnings("null")
    void shouldFailWhenEmailAlreadyExists() throws Exception {
        User existingUser = new User("Existing User", "duplicate@example.com", passwordEncoder.encode("somePassword123"));
        userRepository.save(existingUser);

        String payload = """
                {
                    "name": "Another User",
                    "email": "duplicate@example.com",
                    "password": "anotherPassword123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    @DisplayName("POST /api/auth/register returns 400 Bad Request on missing name")
    @SuppressWarnings("null")
    void shouldFailWhenNameIsMissing() throws Exception {
        String payload = """
                {
                    "name": "",
                    "email": "valid@example.com",
                    "password": "password123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("POST /api/auth/register returns 400 Bad Request on invalid email format")
    @SuppressWarnings("null")
    void shouldFailWhenEmailIsInvalid() throws Exception {
        String payload = """
                {
                    "name": "Valid Name",
                    "email": "invalid-email-format",
                    "password": "password123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    @DisplayName("POST /api/auth/register returns 400 Bad Request on short password")
    @SuppressWarnings("null")
    void shouldFailWhenPasswordIsTooShort() throws Exception {
        String payload = """
                {
                    "name": "Valid Name",
                    "email": "valid@example.com",
                    "password": "123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    // =========================================================================
    // Login Tests
    // =========================================================================

    @Test
    @DisplayName("POST /api/auth/login returns 200 OK and valid JWT on correct credentials")
    @SuppressWarnings("null")
    void shouldLoginSuccessfullyWithValidCredentials() throws Exception {
        User user = new User("Naveen User", "naveen@example.com", passwordEncoder.encode("Test@12345"));
        userRepository.save(user);

        String loginPayload = """
                {
                    "email": "naveen@example.com",
                    "password": "Test@12345"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isString())
                .andExpect(jsonPath("$.token").isNotEmpty());
    }

    @Test
    @DisplayName("POST /api/auth/login returns 401 Unauthorized on wrong password")
    @SuppressWarnings("null")
    void shouldFailLoginWithIncorrectPassword() throws Exception {
        User user = new User("Naveen User", "naveen@example.com", passwordEncoder.encode("Test@12345"));
        userRepository.save(user);

        String loginPayload = """
                {
                    "email": "naveen@example.com",
                    "password": "WrongPassword999"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.message").value("Invalid email or password"));
    }

    @Test
    @DisplayName("POST /api/auth/login returns 401 Unauthorized on non-existent email")
    @SuppressWarnings("null")
    void shouldFailLoginWithNonExistentEmail() throws Exception {
        String loginPayload = """
                {
                    "email": "nonexistent@example.com",
                    "password": "Test@12345"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.message").value("Invalid email or password"));
    }

    // =========================================================================
    // Protected Endpoint Access Tests (GET /api/auth/me)
    // =========================================================================

    @Test
    @DisplayName("GET /api/auth/me returns 401 Unauthorized when no JWT token is provided")
    @SuppressWarnings("null")
    void shouldRejectProtectedEndpointWithoutToken() throws Exception {
        mockMvc.perform(get("/api/auth/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/auth/me returns 401 Unauthorized when invalid JWT token is provided")
    @SuppressWarnings("null")
    void shouldRejectProtectedEndpointWithInvalidToken() throws Exception {
        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer invalid.jwt.token"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/auth/me returns 200 OK and user profile when valid JWT token is provided")
    @SuppressWarnings("null")
    void shouldAllowAccessToProtectedEndpointWithValidJwt() throws Exception {
        User user = new User("Naveen User", "naveen@example.com", passwordEncoder.encode("Test@12345"));
        userRepository.save(user);

        // 1. Log in to acquire real JWT
        String loginPayload = """
                {
                    "email": "naveen@example.com",
                    "password": "Test@12345"
                }
                """;

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andReturn();

        String token = JsonPath.read(loginResult.getResponse().getContentAsString(), "$.token");
        assertThat(token).isNotBlank();

        // 2. Access protected endpoint with Bearer token
        mockMvc.perform(get("/api/auth/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.name").value("Naveen User"))
                .andExpect(jsonPath("$.data.email").value("naveen@example.com"));
    }
}
