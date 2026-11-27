package com.devmirror.service.impl;

import com.devmirror.dto.CreateSubmissionRequest;
import com.devmirror.dto.SubmissionResponse;
import com.devmirror.dto.SubmissionTestCaseResultResponse;
import com.devmirror.entity.Problem;
import com.devmirror.entity.Submission;
import com.devmirror.entity.SubmissionStatus;
import com.devmirror.entity.SubmissionTestCaseResult;
import com.devmirror.entity.TestCaseResultStatus;
import com.devmirror.entity.User;
import com.devmirror.exception.ResourceNotFoundException;
import com.devmirror.execution.ExecutionService;
import com.devmirror.repository.ProblemRepository;
import com.devmirror.repository.SubmissionRepository;
import com.devmirror.repository.SubmissionTestCaseResultRepository;
import com.devmirror.repository.TestCaseRepository;
import com.devmirror.repository.UserRepository;
import com.devmirror.service.SubmissionService;
import com.devmirror.service.TestCaseEvaluationService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service implementation managing coding problem submissions in PostgreSQL
 * and orchestrating automated test case evaluation.
 */
@Service
public class SubmissionServiceImpl implements SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final ExecutionService executionService;
    private final TestCaseEvaluationService testCaseEvaluationService;
    private final SubmissionTestCaseResultRepository submissionTestCaseResultRepository;
    private final TestCaseRepository testCaseRepository;

    public SubmissionServiceImpl(
            SubmissionRepository submissionRepository,
            UserRepository userRepository,
            ProblemRepository problemRepository,
            ExecutionService executionService,
            TestCaseEvaluationService testCaseEvaluationService,
            SubmissionTestCaseResultRepository submissionTestCaseResultRepository,
            TestCaseRepository testCaseRepository
    ) {
        this.submissionRepository = submissionRepository;
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.executionService = executionService;
        this.testCaseEvaluationService = testCaseEvaluationService;
        this.submissionTestCaseResultRepository = submissionTestCaseResultRepository;
        this.testCaseRepository = testCaseRepository;
    }

    @Override
    @Transactional
    public SubmissionResponse createSubmission(String userEmail, CreateSubmissionRequest request) {
        User user = findUserByEmail(userEmail);

        if (!executionService.isLanguageSupported(request.getLanguage())) {
            throw new IllegalArgumentException("Unsupported programming language: " + request.getLanguage());
        }

        Problem problem = problemRepository.findById(request.getProblemId())
                .orElseThrow(() -> new ResourceNotFoundException("Problem", "id", request.getProblemId()));

        String normalizedLanguage = com.devmirror.entity.SupportedLanguage.from(request.getLanguage()).name();
        Submission submission = new Submission(
                user,
                problem,
                normalizedLanguage,
                request.getSourceCode()
        );
        submission.setStatus(SubmissionStatus.PENDING);

        Submission saved = submissionRepository.save(submission);

        // Dispatch to Phase 8.2 test case evaluation engine
        return testCaseEvaluationService.evaluate(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SubmissionResponse> getUserSubmissions(String userEmail) {
        User user = findUserByEmail(userEmail);
        List<Submission> submissions = submissionRepository.findByUserIdOrderBySubmittedAtDesc(user.getId());

        return submissions.stream()
                .map(SubmissionResponse::fromEntity)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public SubmissionResponse getSubmissionById(String userEmail, Long submissionId) {
        User user = findUserByEmail(userEmail);

        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new ResourceNotFoundException("Submission", "id", submissionId));

        if (!submission.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("You do not have permission to view this submission");
        }

        List<SubmissionTestCaseResult> results = submissionTestCaseResultRepository.findBySubmissionIdOrderByIdAsc(submissionId);
        long totalTests = testCaseRepository.countByProblemId(submission.getProblem().getId());
        long passedTests = results.stream().filter(r -> r.getStatus() == TestCaseResultStatus.PASSED).count();

        List<SubmissionTestCaseResultResponse> resultResponses = new java.util.ArrayList<>();
        for (int i = 0; i < results.size(); i++) {
            resultResponses.add(SubmissionTestCaseResultResponse.fromEntity(results.get(i), i + 1));
        }

        return SubmissionResponse.fromEntity(submission, (int) passedTests, (int) totalTests, resultResponses);
    }

    private User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
    }
}
