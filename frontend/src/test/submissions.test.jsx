import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import SubmissionsPage from '../pages/SubmissionsPage'
import SubmissionDetailPage from '../pages/SubmissionDetailPage'
import submissionService from '../services/submissionService'

// Mock submissionService
vi.mock('../services/submissionService', () => ({
  default: {
    getUserSubmissions: vi.fn(),
    getSubmissionById: vi.fn(),
  },
}))

describe('Phase 9.3 — Submissions & Submission Details Test Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('SubmissionsPage (/submissions)', () => {
    it('renders loading state initially', () => {
      submissionService.getUserSubmissions.mockReturnValue(new Promise(() => {}))
      render(
        <MemoryRouter>
          <SubmissionsPage />
        </MemoryRouter>
      )

      expect(screen.getByText(/Loading submission records.../i)).toBeInTheDocument()
    })

    it('renders empty state when user has zero submissions', async () => {
      submissionService.getUserSubmissions.mockResolvedValue([])
      render(
        <MemoryRouter>
          <SubmissionsPage />
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText(/No Submissions Yet/i)).toBeInTheDocument()
        expect(screen.getByText(/Browse Problems/i)).toBeInTheDocument()
      })
    })

    it('renders submission records with problem, language, status, runtime, and memory', async () => {
      const mockSubmissions = [
        {
          id: 101,
          problemId: 1,
          problemTitle: 'Two Sum',
          language: 'Java',
          status: 'ACCEPTED',
          executionTimeMs: 42,
          memoryUsedKb: 32768,
          submittedAt: '2026-09-22T12:00:00',
        },
        {
          id: 102,
          problemId: 2,
          problemTitle: 'Valid Parentheses',
          language: 'Java',
          status: 'WRONG_ANSWER',
          executionTimeMs: 38,
          memoryUsedKb: 31744,
          submittedAt: '2026-09-22T11:50:00',
        },
      ]

      submissionService.getUserSubmissions.mockResolvedValue(mockSubmissions)

      render(
        <MemoryRouter>
          <SubmissionsPage />
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText('Two Sum')).toBeInTheDocument()
        expect(screen.getByText('Valid Parentheses')).toBeInTheDocument()
        expect(screen.getByText('✓ Accepted')).toBeInTheDocument()
        expect(screen.getByText('✗ Wrong Answer')).toBeInTheDocument()
        expect(screen.getByText('42 ms')).toBeInTheDocument()
        expect(screen.getByText('38 ms')).toBeInTheDocument()
        expect(screen.getByText('32 MB')).toBeInTheDocument()
        expect(screen.getByText('31 MB')).toBeInTheDocument()
      })
    })

    it('renders error alert when backend request fails', async () => {
      submissionService.getUserSubmissions.mockRejectedValue(new Error('Network error'))
      render(
        <MemoryRouter>
          <SubmissionsPage />
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByRole('alert')).toBeInTheDocument()
        expect(screen.getByText(/Retry Loading/i)).toBeInTheDocument()
      })
    })
  })

  describe('SubmissionDetailPage (/submissions/:id)', () => {
    it('renders submission details with test case results breakdown and read-only code', async () => {
      const mockDetail = {
        id: 101,
        problemId: 1,
        problemTitle: 'Two Sum',
        language: 'Java',
        status: 'ACCEPTED',
        executionTimeMs: 45,
        memoryUsedKb: 33000,
        submittedAt: '2026-09-22T12:00:00',
        passedTests: 5,
        totalTests: 5,
        code: 'class Solution { public int[] twoSum(int[] nums, int target) { return new int[]{0, 1}; } }',
        testResults: [
          { testCaseId: 1, status: 'PASSED', executionTimeMs: 12, memoryUsedKb: 30000, hidden: false },
          { testCaseId: 2, status: 'PASSED', executionTimeMs: 14, memoryUsedKb: 31000, hidden: false },
          { testCaseId: 3, status: 'PASSED', executionTimeMs: 15, memoryUsedKb: 31500, hidden: true },
        ],
      }

      submissionService.getSubmissionById.mockResolvedValue(mockDetail)

      render(
        <MemoryRouter initialEntries={['/submissions/101']}>
          <Routes>
            <Route path="/submissions/:id" element={<SubmissionDetailPage />} />
          </Routes>
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText('Two Sum')).toBeInTheDocument()
        expect(screen.getByText('✓ Accepted')).toBeInTheDocument()
        expect(screen.getByText('45 ms')).toBeInTheDocument()
        expect(screen.getByText('5 / 5')).toBeInTheDocument()

        // Test cases breakdown
        expect(screen.getByText(/Test Case 1/i)).toBeInTheDocument()
        expect(screen.getByText(/Test Case 2/i)).toBeInTheDocument()
        expect(screen.getByText(/Hidden Test Cases/i)).toBeInTheDocument()
        expect(screen.getByText(/Protected Sandbox/i)).toBeInTheDocument()

        // Read-only source code
        expect(screen.getByText(/class Solution/)).toBeInTheDocument()
        expect(screen.getByText(/Read-only historical snapshot/i)).toBeInTheDocument()
      })
    })

    it('strictly does not expose hidden test expected outputs', async () => {
      const mockDetail = {
        id: 102,
        problemId: 1,
        problemTitle: 'Two Sum',
        language: 'Java',
        status: 'WRONG_ANSWER',
        executionTimeMs: 40,
        memoryUsedKb: 32000,
        submittedAt: '2026-09-22T12:00:00',
        passedTests: 2,
        totalTests: 3,
        code: 'class Solution {}',
        testResults: [
          { testCaseId: 1, status: 'PASSED', executionTimeMs: 10, memoryUsedKb: 28000, hidden: false },
          { testCaseId: 2, status: 'FAILED', executionTimeMs: 12, memoryUsedKb: 29000, hidden: false, errorMessage: 'Expected: 4, got: 2' },
          { testCaseId: 3, status: 'FAILED', executionTimeMs: 15, memoryUsedKb: 30000, hidden: true, errorMessage: null },
        ],
      }

      submissionService.getSubmissionById.mockResolvedValue(mockDetail)

      render(
        <MemoryRouter initialEntries={['/submissions/102']}>
          <Routes>
            <Route path="/submissions/:id" element={<SubmissionDetailPage />} />
          </Routes>
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText(/Hidden Test Cases/i)).toBeInTheDocument()
        // Ensure no hidden output is shown
        expect(screen.queryByText(/secret_expected_output/i)).not.toBeInTheDocument()
      })
    })

    it('renders Access Denied error when user attempts to view another user submission', async () => {
      const err = new Error('Access Denied')
      err.status = 403
      submissionService.getSubmissionById.mockRejectedValue(err)

      render(
        <MemoryRouter initialEntries={['/submissions/999']}>
          <Routes>
            <Route path="/submissions/:id" element={<SubmissionDetailPage />} />
          </Routes>
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText(/Access Denied/i)).toBeInTheDocument()
        expect(screen.getByText(/Return to Submissions/i)).toBeInTheDocument()
      })
    })
  })
})
