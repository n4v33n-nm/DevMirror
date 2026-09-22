package com.devmirror.service.impl;

import com.devmirror.dto.HealthStatusResponse;
import com.devmirror.service.HealthService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Implementation of {@link HealthService} providing diagnostic and environment status.
 */
@Service
public class HealthServiceImpl implements HealthService {

    @Value("${spring.application.name:devmirror-backend}")
    private String serviceName;

    @Value("${app.version:0.0.1-SNAPSHOT}")
    private String version;

    @Value("${app.environment:development}")
    private String environment;

    @Override
    public HealthStatusResponse getSystemHealth() {
        return new HealthStatusResponse(
                "UP",
                serviceName,
                version,
                environment
        );
    }
}
