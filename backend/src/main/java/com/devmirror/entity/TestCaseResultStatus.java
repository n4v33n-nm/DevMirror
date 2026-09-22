package com.devmirror.entity;

/**
 * Enumeration representing the execution outcome status of an individual test case.
 */
public enum TestCaseResultStatus {
    PASSED,
    WRONG_ANSWER,
    COMPILE_ERROR,
    RUNTIME_ERROR,
    TIME_LIMIT_EXCEEDED,
    ERROR
}
