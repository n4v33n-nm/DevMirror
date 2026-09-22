package com.devmirror.execution;

import com.devmirror.entity.SubmissionStatus;

/**
 * Execution lifecycle status for a code submission.
 * Includes RUNNING to represent active execution by a sandbox worker,
 * alongside standard submission evaluation statuses.
 */
public enum ExecutionStatus {
    PENDING,
    RUNNING,
    ACCEPTED,
    WRONG_ANSWER,
    COMPILE_ERROR,
    RUNTIME_ERROR,
    TIME_LIMIT_EXCEEDED,
    ERROR;

    /**
     * Maps the execution status to the corresponding domain {@link SubmissionStatus}.
     * Returns PENDING if the execution is still RUNNING or PENDING.
     */
    public SubmissionStatus toSubmissionStatus() {
        return switch (this) {
            case PENDING, RUNNING -> SubmissionStatus.PENDING;
            case ACCEPTED -> SubmissionStatus.ACCEPTED;
            case WRONG_ANSWER -> SubmissionStatus.WRONG_ANSWER;
            case COMPILE_ERROR -> SubmissionStatus.COMPILE_ERROR;
            case RUNTIME_ERROR -> SubmissionStatus.RUNTIME_ERROR;
            case TIME_LIMIT_EXCEEDED -> SubmissionStatus.TIME_LIMIT_EXCEEDED;
            case ERROR -> SubmissionStatus.ERROR;
        };
    }
}
