package com.devmirror.exception;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Standardized error payload returned to clients when a request fails.
 */
public class ErrorResponse {

    private boolean success;
    private String error;
    private String message;
    private int status;
    private Instant timestamp;
    private List<String> validationErrors;

    public ErrorResponse() {
        this.success = false;
        this.timestamp = Instant.now();
        this.validationErrors = new ArrayList<>();
    }

    public ErrorResponse(String error, String message, int status) {
        this.success = false;
        this.error = error;
        this.message = message;
        this.status = status;
        this.timestamp = Instant.now();
        this.validationErrors = new ArrayList<>();
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Instant timestamp) {
        this.timestamp = timestamp;
    }

    public List<String> getValidationErrors() {
        return validationErrors;
    }

    public void setValidationErrors(List<String> validationErrors) {
        this.validationErrors = validationErrors;
    }
}
