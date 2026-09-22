package com.devmirror.entity;

/**
 * Enumeration representing the execution lifecycle status of a code submission.
 */
public enum SubmissionStatus {
    PENDING,
    ACCEPTED,
    WRONG_ANSWER,
    COMPILE_ERROR,
    RUNTIME_ERROR,
    TIME_LIMIT_EXCEEDED,
    ERROR
}
