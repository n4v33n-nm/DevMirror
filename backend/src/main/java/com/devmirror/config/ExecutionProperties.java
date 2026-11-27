package com.devmirror.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/**
 * Configuration properties for the DevMirror code execution sandbox.
 * Centralizes all resource limits, timeouts, and Docker settings to avoid magic numbers.
 */
@Configuration
@ConfigurationProperties(prefix = "devmirror.execution")
public class ExecutionProperties {

    /**
     * Maximum execution time in milliseconds before terminating the sandbox container.
     */
    private long timeoutMs = 10000L;

    /**
     * Memory limit string passed to Docker (e.g. "256m").
     */
    private String memoryLimit = "256m";

    /**
     * CPU quota string passed to Docker (e.g. "1.0").
     */
    private String cpuLimit = "1.0";

    /**
     * Maximum number of simultaneous processes or threads allowed inside the container.
     */
    private int pidsLimit = 64;

    /**
     * Maximum allowed source code size in characters/bytes. Default is 64 KB (65536).
     */
    private int maxSourceSize = 65536;

    /**
     * Maximum allowed custom test input size in characters/bytes. Default is 64 KB (65536).
     */
    private int maxInputSize = 65536;

    /**
     * Maximum output capture size in bytes for stdout/stderr to prevent memory and disk exhaustion.
     * Default is 1 MB (1048576).
     */
    private int maxOutputSize = 1048576;

    /**
     * Docker image utilized for compiling and running Java submissions.
     */
    private String dockerImage = "eclipse-temurin:17-jdk-alpine";

    /**
     * Docker image utilized for running Python submissions.
     */
    private String pythonDockerImage = "python:3-alpine";

    /**
     * Docker image utilized for compiling and running C/C++ submissions.
     */
    private String gccDockerImage = "gcc:13";

    /**
     * Docker image utilized for running JavaScript (Node.js) submissions.
     */
    private String nodeDockerImage = "node:alpine";

    /**
     * Master switch to enable or disable actual Docker execution.
     */
    private boolean enabled = true;

    public long getTimeoutMs() {
        return timeoutMs;
    }

    public void setTimeoutMs(long timeoutMs) {
        this.timeoutMs = timeoutMs;
    }

    public String getMemoryLimit() {
        return memoryLimit;
    }

    public void setMemoryLimit(String memoryLimit) {
        this.memoryLimit = memoryLimit;
    }

    public String getCpuLimit() {
        return cpuLimit;
    }

    public void setCpuLimit(String cpuLimit) {
        this.cpuLimit = cpuLimit;
    }

    public int getPidsLimit() {
        return pidsLimit;
    }

    public void setPidsLimit(int pidsLimit) {
        this.pidsLimit = pidsLimit;
    }

    public int getMaxSourceSize() {
        return maxSourceSize;
    }

    public void setMaxSourceSize(int maxSourceSize) {
        this.maxSourceSize = maxSourceSize;
    }

    public int getMaxInputSize() {
        return maxInputSize;
    }

    public void setMaxInputSize(int maxInputSize) {
        this.maxInputSize = maxInputSize;
    }

    public int getMaxOutputSize() {
        return maxOutputSize;
    }

    public void setMaxOutputSize(int maxOutputSize) {
        this.maxOutputSize = maxOutputSize;
    }

    public String getDockerImage() {
        return dockerImage;
    }

    public void setDockerImage(String dockerImage) {
        this.dockerImage = dockerImage;
    }

    public String getPythonDockerImage() {
        return pythonDockerImage;
    }

    public void setPythonDockerImage(String pythonDockerImage) {
        this.pythonDockerImage = pythonDockerImage;
    }

    public String getGccDockerImage() {
        return gccDockerImage;
    }

    public void setGccDockerImage(String gccDockerImage) {
        this.gccDockerImage = gccDockerImage;
    }

    public String getNodeDockerImage() {
        return nodeDockerImage;
    }

    public void setNodeDockerImage(String nodeDockerImage) {
        this.nodeDockerImage = nodeDockerImage;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }
}
