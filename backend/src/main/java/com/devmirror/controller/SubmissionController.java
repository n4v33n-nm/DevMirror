package com.devmirror.controller;

import com.devmirror.dto.CreateSubmissionRequest;
import com.devmirror.dto.SubmissionResponse;
import com.devmirror.service.SubmissionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;
import java.util.List;

/**
 * REST controller managing code submissions.
 * Requires valid JWT authentication for all operations.
 */
@RestController
@RequestMapping({"/api/submissions", "/api/v1/submissions"})
public class SubmissionController {

    private final SubmissionService submissionService;

    public SubmissionController(SubmissionService submissionService) {
        this.submissionService = submissionService;
    }

    /**
     * Submit code solution for a problem.
     * Authenticated user identity is inferred strictly from Spring Security.
     *
     * @param request   submission payload containing problemId, language, and sourceCode
     * @param principal authenticated user principal
     * @return created submission with status PENDING
     */
    @PostMapping
    public ResponseEntity<SubmissionResponse> createSubmission(
            @Valid @RequestBody CreateSubmissionRequest request,
            Principal principal
    ) {
        SubmissionResponse response = submissionService.createSubmission(principal.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * Retrieve all submissions submitted by the authenticated user.
     *
     * @param principal authenticated user principal
     * @return list of user submissions
     */
    @GetMapping
    public ResponseEntity<List<SubmissionResponse>> getUserSubmissions(Principal principal) {
        List<SubmissionResponse> submissions = submissionService.getUserSubmissions(principal.getName());
        return ResponseEntity.ok(submissions);
    }

    /**
     * Retrieve a specific submission by ID, restricted to the submission owner.
     *
     * @param id        submission identifier
     * @param principal authenticated user principal
     * @return submission details
     */
    @GetMapping("/{id}")
    public ResponseEntity<SubmissionResponse> getSubmissionById(
            @PathVariable Long id,
            Principal principal
    ) {
        SubmissionResponse submission = submissionService.getSubmissionById(principal.getName(), id);
        return ResponseEntity.ok(submission);
    }
}
