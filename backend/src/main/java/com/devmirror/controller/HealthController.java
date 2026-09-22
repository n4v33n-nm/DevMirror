package com.devmirror.controller;

import com.devmirror.dto.ApiResponse;
import com.devmirror.dto.HealthStatusResponse;
import com.devmirror.service.HealthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * REST controller for health checks and service liveness verification.
 */
@RestController
@RequestMapping({"/api/health", "/api/v1/health"})
public class HealthController {

    private final HealthService healthService;
    private final JdbcTemplate jdbcTemplate;

    public HealthController(HealthService healthService, JdbcTemplate jdbcTemplate) {
        this.healthService = healthService;
        this.jdbcTemplate = jdbcTemplate;
    }

    /**
     * Endpoint to check API server operational readiness and version.
     *
     * @return Standard ApiResponse enclosing HealthStatusResponse
     */
    @GetMapping
    public ResponseEntity<ApiResponse<HealthStatusResponse>> checkHealth() {
        HealthStatusResponse health = healthService.getSystemHealth();
        return ResponseEntity.ok(ApiResponse.success("Service is healthy and operational", health));
    }

    /**
     * Endpoint to test database connectivity using JdbcTemplate.
     * Maps to GET /api/health/db and GET /api/v1/health/db.
     *
     * @return HTTP 200 with status and database name when connection succeeds,
     *         or HTTP 503 error response when connection fails.
     */
    @GetMapping("/db")
    public ResponseEntity<Map<String, Object>> checkDatabaseHealth() {
        try {
            jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            Map<String, Object> response = new LinkedHashMap<>();
            response.put("status", "UP");
            response.put("database", "PostgreSQL");
            return ResponseEntity.ok(response);
        } catch (Exception ex) {
            Map<String, Object> errorResponse = new LinkedHashMap<>();
            errorResponse.put("status", "DOWN");
            errorResponse.put("database", "PostgreSQL");
            errorResponse.put("error", "Database connection failed: " + ex.getMessage());
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(errorResponse);
        }
    }
}

