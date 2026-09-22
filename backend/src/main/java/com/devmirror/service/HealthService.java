package com.devmirror.service;

import com.devmirror.dto.HealthStatusResponse;

/**
 * Service contract for platform diagnostics and health telemetry.
 */
public interface HealthService {

    /**
     * Retrieves current operational status and environment metadata of the platform.
     *
     * @return HealthStatusResponse containing system status details
     */
    HealthStatusResponse getSystemHealth();
}
