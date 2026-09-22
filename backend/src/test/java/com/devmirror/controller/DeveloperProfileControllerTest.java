package com.devmirror.controller;

import com.devmirror.entity.DeveloperProfile;
import com.devmirror.entity.User;
import com.devmirror.repository.DeveloperProfileRepository;
import com.devmirror.repository.UserRepository;
import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.AfterEach;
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

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Automated integration tests for the protected /api/profile endpoints.
 * Validates profile creation, retrieval, updates, security, and error handling.
 */
@SpringBootTest
@AutoConfigureMockMvc
class DeveloperProfileControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private DeveloperProfileRepository developerProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @BeforeEach
    void setUp() {
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();
    }

    @AfterEach
    void tearDown() {
        developerProfileRepository.deleteAll();
        userRepository.deleteAll();
    }

    private String registerAndLogin(String name, String email, String password) throws Exception {
        User user = new User(name, email, passwordEncoder.encode(password));
        userRepository.save(user);

        String loginPayload = String.format("""
                {
                    "email": "%s",
                    "password": "%s"
                }
                """, email, password);

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andReturn();

        return JsonPath.read(loginResult.getResponse().getContentAsString(), "$.token");
    }

    // =========================================================================
    // 1. Create Profile with Valid JWT
    // =========================================================================

    @Test
    @DisplayName("POST /api/profile creates profile for authenticated user and returns 201 Created")
    @SuppressWarnings("null")
    void shouldCreateProfileWithValidJwt() throws Exception {
        String token = registerAndLogin("Sarah Connor", "sarah@example.com", "Password@123");

        String profilePayload = """
                {
                    "primaryLanguage": "Java",
                    "experienceLevel": "SENIOR",
                    "bio": "Passionate backend engineer with 8 years of Spring Boot experience.",
                    "githubUsername": "sarahconnor"
                }
                """;

        mockMvc.perform(post("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(profilePayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.userId").isNumber())
                .andExpect(jsonPath("$.name").value("Sarah Connor"))
                .andExpect(jsonPath("$.email").value("sarah@example.com"))
                .andExpect(jsonPath("$.primaryLanguage").value("Java"))
                .andExpect(jsonPath("$.experienceLevel").value("SENIOR"))
                .andExpect(jsonPath("$.bio").value("Passionate backend engineer with 8 years of Spring Boot experience."))
                .andExpect(jsonPath("$.githubUsername").value("sarahconnor"))
                .andExpect(jsonPath("$.createdAt").exists())
                .andExpect(jsonPath("$.updatedAt").exists())
                // Verify sensitive data is NEVER returned
                .andExpect(jsonPath("$.password").doesNotExist())
                .andExpect(jsonPath("$.passwordHash").doesNotExist())
                .andExpect(jsonPath("$.jwt").doesNotExist())
                .andExpect(jsonPath("$.jwtSecret").doesNotExist());
    }

    // =========================================================================
    // 2. Get Profile with Valid JWT
    // =========================================================================

    @Test
    @DisplayName("GET /api/profile returns 200 OK with authenticated user's developer profile")
    @SuppressWarnings("null")
    void shouldGetProfileWithValidJwt() throws Exception {
        String token = registerAndLogin("Kyle Reese", "kyle@example.com", "Password@123");

        User user = userRepository.findByEmail("kyle@example.com").orElseThrow();
        DeveloperProfile profile = new DeveloperProfile(user, "Python", "MID_LEVEL", "Data and scripting enthusiast.", "kylereese");
        developerProfileRepository.save(profile);

        mockMvc.perform(get("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(profile.getId()))
                .andExpect(jsonPath("$.userId").value(user.getId()))
                .andExpect(jsonPath("$.name").value("Kyle Reese"))
                .andExpect(jsonPath("$.email").value("kyle@example.com"))
                .andExpect(jsonPath("$.primaryLanguage").value("Python"))
                .andExpect(jsonPath("$.experienceLevel").value("MID_LEVEL"))
                .andExpect(jsonPath("$.bio").value("Data and scripting enthusiast."))
                .andExpect(jsonPath("$.githubUsername").value("kylereese"))
                .andExpect(jsonPath("$.password").doesNotExist())
                .andExpect(jsonPath("$.passwordHash").doesNotExist());
    }

    // =========================================================================
    // 3. Update Profile with Valid JWT
    // =========================================================================

    @Test
    @DisplayName("PUT /api/profile updates profile and returns 200 OK")
    @SuppressWarnings("null")
    void shouldUpdateProfileWithValidJwt() throws Exception {
        String token = registerAndLogin("John Connor", "john@example.com", "Password@123");

        User user = userRepository.findByEmail("john@example.com").orElseThrow();
        DeveloperProfile existing = new DeveloperProfile(user, "Go", "JUNIOR", "Starting my journey.", "jconnor");
        developerProfileRepository.save(existing);

        String updatePayload = """
                {
                    "primaryLanguage": "Go",
                    "experienceLevel": "MID_LEVEL",
                    "bio": "Promoted! Now building high-throughput microservices.",
                    "githubUsername": "johnconnor-dev"
                }
                """;

        mockMvc.perform(put("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(existing.getId()))
                .andExpect(jsonPath("$.userId").value(user.getId()))
                .andExpect(jsonPath("$.primaryLanguage").value("Go"))
                .andExpect(jsonPath("$.experienceLevel").value("MID_LEVEL"))
                .andExpect(jsonPath("$.bio").value("Promoted! Now building high-throughput microservices."))
                .andExpect(jsonPath("$.githubUsername").value("johnconnor-dev"));

        DeveloperProfile updated = developerProfileRepository.findByUserId(user.getId()).orElseThrow();
        assertThat(updated.getExperienceLevel()).isEqualTo("MID_LEVEL");
        assertThat(updated.getBio()).isEqualTo("Promoted! Now building high-throughput microservices.");
    }

    // =========================================================================
    // 4. Access Profile Without JWT
    // =========================================================================

    @Test
    @DisplayName("POST /api/profile without JWT returns 401 Unauthorized")
    @SuppressWarnings("null")
    void shouldRejectCreateProfileWithoutToken() throws Exception {
        String payload = """
                {
                    "primaryLanguage": "Java",
                    "experienceLevel": "SENIOR"
                }
                """;

        mockMvc.perform(post("/api/profile")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("GET /api/profile without JWT returns 401 Unauthorized")
    @SuppressWarnings("null")
    void shouldRejectGetProfileWithoutToken() throws Exception {
        mockMvc.perform(get("/api/profile")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    @DisplayName("PUT /api/profile without JWT returns 401 Unauthorized")
    @SuppressWarnings("null")
    void shouldRejectUpdateProfileWithoutToken() throws Exception {
        String payload = """
                {
                    "primaryLanguage": "Java",
                    "experienceLevel": "LEAD"
                }
                """;

        mockMvc.perform(put("/api/profile")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    // =========================================================================
    // 5. Invalid Profile Data (Validation Errors)
    // =========================================================================

    @Test
    @DisplayName("POST /api/profile with blank primaryLanguage returns 400 Bad Request")
    @SuppressWarnings("null")
    void shouldFailWhenPrimaryLanguageIsBlank() throws Exception {
        String token = registerAndLogin("Test User", "testval@example.com", "Password@123");

        String payload = """
                {
                    "primaryLanguage": "",
                    "experienceLevel": "SENIOR"
                }
                """;

        mockMvc.perform(post("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.validationErrors").isArray());
    }

    @Test
    @DisplayName("POST /api/profile with blank experienceLevel returns 400 Bad Request")
    @SuppressWarnings("null")
    void shouldFailWhenExperienceLevelIsBlank() throws Exception {
        String token = registerAndLogin("Test User 2", "testval2@example.com", "Password@123");

        String payload = """
                {
                    "primaryLanguage": "Rust",
                    "experienceLevel": ""
                }
                """;

        mockMvc.perform(post("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.validationErrors").isArray());
    }

    @Test
    @DisplayName("POST /api/profile with bio exceeding 1000 chars returns 400 Bad Request")
    @SuppressWarnings("null")
    void shouldFailWhenBioIsTooLong() throws Exception {
        String token = registerAndLogin("Test User 3", "testval3@example.com", "Password@123");
        String longBio = "A".repeat(1001);

        String payload = String.format("""
                {
                    "primaryLanguage": "TypeScript",
                    "experienceLevel": "LEAD",
                    "bio": "%s"
                }
                """, longBio);

        mockMvc.perform(post("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    // =========================================================================
    // 6. Attempt Duplicate Profile Creation
    // =========================================================================

    @Test
    @DisplayName("POST /api/profile returns 409 Conflict when user already has a profile")
    @SuppressWarnings("null")
    void shouldFailWhenProfileAlreadyExistsForUser() throws Exception {
        String token = registerAndLogin("Duplicate Tester", "duplicate.profile@example.com", "Password@123");

        String initialPayload = """
                {
                    "primaryLanguage": "Kotlin",
                    "experienceLevel": "SENIOR",
                    "bio": "Android and backend engineer.",
                    "githubUsername": "kotlindev"
                }
                """;

        // 1. Initial creation succeeds
        mockMvc.perform(post("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(initialPayload))
                .andExpect(status().isCreated());

        // 2. Duplicate creation attempt fails with 409 Conflict
        String duplicatePayload = """
                {
                    "primaryLanguage": "Swift",
                    "experienceLevel": "LEAD",
                    "bio": "Trying to create second profile.",
                    "githubUsername": "swiftdev"
                }
                """;

        mockMvc.perform(post("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(duplicatePayload))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    // =========================================================================
    // 7. Non-Existent Profile Handling
    // =========================================================================

    @Test
    @DisplayName("GET /api/profile returns 404 Not Found when profile has not been created")
    @SuppressWarnings("null")
    void shouldReturnNotFoundWhenProfileDoesNotExist() throws Exception {
        String token = registerAndLogin("No Profile User", "noprofile@example.com", "Password@123");

        mockMvc.perform(get("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    @DisplayName("PUT /api/profile returns 404 Not Found when attempting to update non-existent profile")
    @SuppressWarnings("null")
    void shouldReturnNotFoundWhenUpdatingNonExistentProfile() throws Exception {
        String token = registerAndLogin("No Profile User 2", "noprofile2@example.com", "Password@123");

        String updatePayload = """
                {
                    "primaryLanguage": "C++",
                    "experienceLevel": "STAFF",
                    "bio": "Systems programmer."
                }
                """;

        mockMvc.perform(put("/api/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }
}
