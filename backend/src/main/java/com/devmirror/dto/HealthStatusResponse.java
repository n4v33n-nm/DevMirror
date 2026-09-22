package com.devmirror.dto;

import java.time.Instant;

/**
 * Data Transfer Object representing system operational health and diagnostics.
 */
public class HealthStatusResponse {

    private String status;
    private String serviceName;
    private String version;
    private String environment;
    private Instant timestamp;

    public HealthStatusResponse() {
        this.timestamp = Instant.now();
    }

    public HealthStatusResponse(String status, String serviceName, String version, String environment) {
        this.status = status;
        this.serviceName = serviceName;
        this.version = version;
        this.environment = environment;
        this.timestamp = Instant.now();
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getServiceName() {
        return serviceName;
    }

    public void setServiceName(String serviceName) {
        this.serviceName = serviceName;
    }

    public String getVersion() {
        return version;
    }

    public void setVersion(String version) {
        this.version = version;
    }

    public String getEnvironment() {
        return environment;
    }

    public void setEnvironment(String environment) {
        this.environment = environment;
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Instant timestamp) {
        this.timestamp = timestamp;
    }
}
