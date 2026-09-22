package com.devmirror.service;

import com.devmirror.dto.CodeRunRequest;
import com.devmirror.dto.CodeRunResponse;

/**
 * Service contract for transient code execution against custom or sample test inputs.
 * Executes user code in the isolated Docker execution sandbox without persisting a database submission.
 */
public interface CodeRunService {

    /**
     * Executes the submitted code in an isolated Docker container against custom or sample input.
     *
     * @param request the run code request payload
     * @return transient execution response with status, output, diagnostics, and metrics
     */
    CodeRunResponse runCode(CodeRunRequest request);
}
