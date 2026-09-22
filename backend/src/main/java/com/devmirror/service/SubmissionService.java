package com.devmirror.service;

import com.devmirror.dto.CreateSubmissionRequest;
import com.devmirror.dto.SubmissionResponse;

import java.util.List;

/**
 * Service contract for managing code submissions, validating problem existence,
 * and securing submission access per user.
 */
public interface SubmissionService {

    /**
     * Creates and records a new code submission for the authenticated user.
     * Sets status to PENDING without triggering execution.
     *
     * @param userEmail email of the authenticated user
     * @param request   submission payload
     * @return created submission details DTO
     */
    SubmissionResponse createSubmission(String userEmail, CreateSubmissionRequest request);

    /**
     * Retrieves all submissions created by the authenticated user, ordered by submission timestamp descending.
     *
     * @param userEmail email of the authenticated user
     * @return list of submission response DTOs
     */
    List<SubmissionResponse> getUserSubmissions(String userEmail);

    /**
     * Retrieves a single submission by its ID, ensuring it belongs to the authenticated user.
     *
     * @param userEmail    email of the authenticated user
     * @param submissionId submission identifier
     * @return submission response DTO
     * @throws com.devmirror.exception.ResourceNotFoundException if submission does not exist
     * @throws org.springframework.security.access.AccessDeniedException if submission belongs to another user
     */
    SubmissionResponse getSubmissionById(String userEmail, Long submissionId);
}
