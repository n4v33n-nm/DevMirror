package com.devmirror.dto;

import com.devmirror.entity.SubmissionStatus;

/**
 * Data transfer object representing the count of submissions with a specific outcome/status.
 */
public class SubmissionOutcomeResponse {

    private String status;
    private long count;

    public SubmissionOutcomeResponse() {
    }

    public SubmissionOutcomeResponse(String status, long count) {
        this.status = status;
        this.count = count;
    }

    public static SubmissionOutcomeResponse of(SubmissionStatus status, long count) {
        return new SubmissionOutcomeResponse(status.name(), count);
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public long getCount() {
        return count;
    }

    public void setCount(long count) {
        this.count = count;
    }
}
