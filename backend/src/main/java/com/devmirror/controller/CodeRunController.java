package com.devmirror.controller;

import com.devmirror.dto.CodeRunRequest;
import com.devmirror.dto.CodeRunResponse;
import com.devmirror.service.CodeRunService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;

/**
 * REST controller for transient code execution.
 * Provides isolated code execution against custom or sample inputs without persisting submissions.
 * Requires valid JWT authentication.
 */
@RestController
@RequestMapping({"/api/code", "/api/v1/code"})
public class CodeRunController {

    private final CodeRunService codeRunService;

    public CodeRunController(CodeRunService codeRunService) {
        this.codeRunService = codeRunService;
    }

    /**
     * Executes user source code against custom or sample input inside the Docker execution sandbox.
     * Does NOT create or save a Submission record in the database.
     *
     * @param request   the execution payload containing problemId, language, sourceCode, and input
     * @param principal authenticated user principal
     * @return transient execution result with output, diagnostics, and metrics
     */
    @PostMapping("/run")
    public ResponseEntity<CodeRunResponse> runCode(
            @Valid @RequestBody CodeRunRequest request,
            Principal principal
    ) {
        CodeRunResponse response = codeRunService.runCode(request);
        return ResponseEntity.ok(response);
    }
}
