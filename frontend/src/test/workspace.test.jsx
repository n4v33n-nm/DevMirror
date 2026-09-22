import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import ProblemsPage from '../pages/ProblemsPage'
import ProblemWorkspacePage from '../pages/ProblemWorkspacePage'
import DashboardPage from '../pages/DashboardPage'
import LoginPage from '../pages/LoginPage'
import ProtectedRoute from '../components/ProtectedRoute'
import LanguageSelector from '../components/LanguageSelector'
import problemService from '../services/problemService'
import submissionService from '../services/submissionService'
import authService from '../services/authService'
import codeService from '../services/codeService'
import progressService from '../services/progressService'

// Mock the services
vi.mock('../services/authService', () => ({
  default: {
    login: vi.fn(),
    register: vi.fn(),
    getCurrentUser: vi.fn().mockResolvedValue({
      id: 1,
      name: 'Test Developer',
      email: 'dev@example.com',
      createdAt: '2026-01-01T00:00:00',
    }),
  },
}))

vi.mock('../services/problemService', () => ({
  default: {
    getProblems: vi.fn(),
    getProblemById: vi.fn(),
    getProblemTestCases: vi.fn(),
  },
}))

vi.mock('../services/submissionService', () => ({
  default: {
    createSubmission: vi.fn(),
    getUserSubmissions: vi.fn(),
    getSubmissionById: vi.fn(),
  },
}))

vi.mock('../services/codeService', () => ({
  default: {
    runCode: vi.fn(),
  },
}))

vi.mock('../services/progressService', () => ({
  default: {
    getUserProgress: vi.fn(),
  },
}))

// Mock Monaco Editor for JSDOM test environment
vi.mock('@monaco-editor/react', () => ({
  default: ({ value, onChange }) => (
    <textarea
      data-testid="monaco-mock-editor"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}))

describe('Phase 9.2 — Coding Problem Workspace Test Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
    sessionStorage.setItem('devmirror_token', 'mock-valid-token')
    authService.getCurrentUser.mockResolvedValue({
      id: 1,
      name: 'Test Developer',
      email: 'dev@example.com',
      createdAt: '2026-01-01T00:00:00',
    })
  })

  // Sample mock problems
  const mockProblems = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'EASY',
      category: 'ARRAY',
      supportedLanguage: 'Java',
      description: 'Given an array of integers nums and target, return indices of two numbers.',
      starterCode: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        return new int[]{};\n    }\n}',
      constraints: '2 <= nums.length <= 10^4',
    },
    {
      id: 2,
      title: 'Longest Substring',
      difficulty: 'MEDIUM',
      category: 'STRING',
      supportedLanguage: 'Java',
      description: 'Find the length of the longest substring without repeating characters.',
      starterCode: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        return 0;\n    }\n}',
      constraints: '0 <= s.length <= 5 * 10^4',
    },
  ]

  const mockTestCases = [
    {
      id: 101,
      problemId: 1,
      input: '2 7 11 15\n9',
      expectedOutput: '0 1',
      hidden: false,
    },
    {
      id: 102,
      problemId: 1,
      input: '3 2 4\n6',
      expectedOutput: '1 2',
      hidden: false,
    },
  ]

  // ============================================================================
  // 1. PROBLEM LIST PAGE TESTS
  // ============================================================================
  describe('Problems List Page', () => {
    it('loads and renders problem titles, difficulties, and categories', async () => {
      problemService.getProblems.mockResolvedValueOnce(mockProblems)

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <ProblemsPage />
          </AuthProvider>
        </MemoryRouter>
      )

      expect(screen.getByText(/loading problem catalog/i)).toBeInTheDocument()

      expect(await screen.findByText('Two Sum')).toBeInTheDocument()
      expect(screen.getByText('Longest Substring')).toBeInTheDocument()
      expect(screen.getAllByText(/^easy$/i).length).toBeGreaterThanOrEqual(1)
      expect(screen.getAllByText('ARRAY').length).toBeGreaterThanOrEqual(1)
      expect(screen.getAllByText('STRING').length).toBeGreaterThanOrEqual(1)
    })

    it('filters problems by difficulty tab', async () => {
      problemService.getProblems.mockResolvedValueOnce(mockProblems)

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <ProblemsPage />
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByText('Two Sum')

      // Click 'Medium' filter button
      const mediumButtons = screen.getAllByRole('button', { name: /medium/i })
      fireEvent.click(mediumButtons[0])

      expect(screen.getByText('Longest Substring')).toBeInTheDocument()
      expect(screen.queryByText('Two Sum')).not.toBeInTheDocument()
    })

    it('filters problems by search query', async () => {
      problemService.getProblems.mockResolvedValueOnce(mockProblems)

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <ProblemsPage />
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByText('Two Sum')

      const searchInput = screen.getByPlaceholderText(/search problems/i)
      fireEvent.change(searchInput, { target: { value: 'longest' } })

      expect(screen.getByText('Longest Substring')).toBeInTheDocument()
      expect(screen.queryByText('Two Sum')).not.toBeInTheDocument()
    })

    it('displays error alert when problem fetch fails', async () => {
      const networkError = new Error('Network error')
      networkError.userMessage = 'Failed to load problem catalog from backend.'
      problemService.getProblems.mockRejectedValueOnce(networkError)

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <ProblemsPage />
          </AuthProvider>
        </MemoryRouter>
      )

      expect(await screen.findByRole('alert')).toHaveTextContent(/failed to load problem catalog/i)
      expect(screen.getByRole('button', { name: /retry loading/i })).toBeInTheDocument()
    })

    it('has navigation link pointing to problem workspace', async () => {
      problemService.getProblems.mockResolvedValueOnce(mockProblems)

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <ProblemsPage />
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByText('Two Sum')

      const links = screen.getAllByRole('link', { name: /two sum|solve/i })
      expect(links.some((l) => l.getAttribute('href') === '/problems/1')).toBe(true)
    })
  })

  // ============================================================================
  // 2. PROBLEM WORKSPACE PAGE TESTS
  // ============================================================================
  describe('Problem Workspace Page', () => {
    it('loads problem details, constraints, sample cases, and initializes editor with starter code', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      // Confirm problem title and description render
      expect(await screen.findByRole('heading', { name: 'Two Sum' })).toBeInTheDocument()
      expect(screen.getByText(/given an array of integers nums/i)).toBeInTheDocument()
      expect(screen.getByText(/2 <= nums.length <= 10\^4/i)).toBeInTheDocument()

      // Confirm sample test case examples render
      expect(screen.getByText(/example 1/i)).toBeInTheDocument()
      expect(screen.getAllByText(/2 7 11 15/)[0]).toBeInTheDocument()
      expect(screen.getByText('0 1')).toBeInTheDocument()

      // Confirm language selector with Java selected by default
      const languageSelect = screen.getByRole('combobox', { name: /programming language/i })
      expect(languageSelect).toBeInTheDocument()
      expect(languageSelect).toHaveValue('Java')
      expect(screen.getByText('Language:')).toBeInTheDocument()

      // Confirm Monaco mock editor initialized with starter code
      const editor = screen.getByTestId('monaco-mock-editor')
      expect(editor.value).toContain('public int[] twoSum')

      // Confirm Submit button exists
      expect(screen.getByRole('button', { name: /submit solution/i })).toBeInTheDocument()
    })

    it('handles problem not found (404)', async () => {
      const notFoundError = new Error('Problem not found')
      notFoundError.userMessage = 'Problem not found'
      problemService.getProblemById.mockRejectedValueOnce(notFoundError)
      problemService.getProblemTestCases.mockResolvedValueOnce([])
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      render(
        <MemoryRouter initialEntries={['/problems/999']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      expect(await screen.findByRole('heading', { name: /problem not found/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /back to problem catalog/i })).toBeInTheDocument()
    })

    it('renders LanguageSelector component in isolation with correct accessibility attributes and props', () => {
      const handleLanguageChange = vi.fn()
      const { rerender } = render(
        <LanguageSelector
          selectedLanguage="Java"
          onLanguageChange={handleLanguageChange}
          availableLanguages={['Java']}
          disabled={false}
        />
      )

      const select = screen.getByRole('combobox', { name: /programming language/i })
      expect(select).toBeInTheDocument()
      expect(select).toHaveValue('Java')
      expect(select).not.toBeDisabled()
      expect(screen.getByLabelText(/language:/i)).toBe(select)

      fireEvent.change(select, { target: { value: 'Java' } })
      expect(handleLanguageChange).toHaveBeenCalledWith('Java')

      rerender(
        <LanguageSelector
          selectedLanguage="Java"
          onLanguageChange={handleLanguageChange}
          availableLanguages={['Java']}
          disabled={true}
        />
      )
      expect(select).toBeDisabled()
    })

    it('renders language selector and verifies Java is selected by default with no unsupported languages', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const select = screen.getByRole('combobox', { name: /programming language/i })
      expect(select).toBeInTheDocument()
      expect(select).toHaveValue('Java')

      // Verify only Java is in the options and does not pretend Python/C++ are supported
      const options = screen.getAllByRole('option')
      expect(options).toHaveLength(1)
      expect(options[0]).toHaveValue('Java')
      expect(options[0]).toHaveTextContent('Java')
      expect(screen.queryByText(/python/i)).not.toBeInTheDocument()
      expect(screen.queryByText(/c\+\+/i)).not.toBeInTheDocument()

      // Ensure Java can be selected
      fireEvent.change(select, { target: { value: 'Java' } })
      expect(select).toHaveValue('Java')
    })

    it('submits solution using the selected language from React state', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 77,
        status: 'ACCEPTED',
        language: 'Java',
        passedTests: 2,
        totalTests: 2,
      })

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const select = screen.getByRole('combobox', { name: /programming language/i })
      expect(select).toHaveValue('Java')

      const submitBtn = screen.getByRole('button', { name: /submit solution/i })
      fireEvent.click(submitBtn)

      await waitFor(() => {
        expect(submissionService.createSubmission).toHaveBeenCalledWith(
          expect.objectContaining({
            problemId: '1',
            language: 'Java',
          })
        )
      })
    })

    it('disables language selector during code evaluation', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      let resolveSubmission
      submissionService.createSubmission.mockReturnValueOnce(
        new Promise((res) => {
          resolveSubmission = res
        })
      )

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const select = screen.getByRole('combobox', { name: /programming language/i })
      expect(select).not.toBeDisabled()

      fireEvent.click(screen.getByRole('button', { name: /submit solution/i }))

      expect(select).toBeDisabled()

      resolveSubmission({
        id: 78,
        status: 'ACCEPTED',
        passedTests: 2,
        totalTests: 2,
      })

      await waitFor(() => {
        expect(select).not.toBeDisabled()
      })
    })
  })

  // ============================================================================
  // 3. SUBMISSION & EVALUATION TESTS
  // ============================================================================
  describe('Submission & Docker Evaluation Results', () => {
    it('submits solution payload and renders ACCEPTED verdict with test metrics', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      const acceptedResult = {
        id: 45,
        submissionId: 45,
        problemId: 1,
        language: 'Java',
        status: 'ACCEPTED',
        executionTimeMs: 142,
        memoryUsedKb: 18450,
        passedTests: 5,
        totalTests: 5,
        testResults: [
          {
            testCaseId: 101,
            status: 'PASSED',
            actualOutput: '0 1',
            executionTimeMs: 25,
            memoryUsedKb: 3400,
            hidden: false,
          },
          {
            testCaseId: 102,
            status: 'PASSED',
            actualOutput: '1 2',
            executionTimeMs: 22,
            memoryUsedKb: 3400,
            hidden: false,
          },
          {
            testCaseId: 103,
            status: 'PASSED',
            actualOutput: null, // Hidden test output is null
            executionTimeMs: 24,
            memoryUsedKb: 3400,
            hidden: true,
          },
        ],
      }
      submissionService.createSubmission.mockResolvedValueOnce(acceptedResult)

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const submitBtn = screen.getByRole('button', { name: /submit solution/i })
      fireEvent.click(submitBtn)

      await waitFor(() => {
        expect(submissionService.createSubmission).toHaveBeenCalledWith({
          problemId: '1',
          language: 'Java',
          sourceCode: mockProblems[0].starterCode,
        })
      })

      // Check overall verdict
      expect(await screen.findByRole('heading', { name: /accepted/i })).toBeInTheDocument()
      expect(screen.getByText(/test cases passed/i)).toHaveTextContent('5 / 5 test cases passed')
      expect(screen.getAllByText(/142 ms/i).length).toBeGreaterThanOrEqual(1)

      // Check test cases list
      expect(screen.getByText('Test Case 1')).toBeInTheDocument()
      expect(screen.getByText('Test Case 2')).toBeInTheDocument()
      expect(screen.getByText(/test case 3 \(hidden\)/i)).toBeInTheDocument()
    })

    it('renders WRONG_ANSWER verdict when test cases fail', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      const wrongAnswerResult = {
        id: 46,
        submissionId: 46,
        problemId: 1,
        language: 'Java',
        status: 'WRONG_ANSWER',
        executionTimeMs: 180,
        memoryUsedKb: 19200,
        passedTests: 1,
        totalTests: 3,
        testResults: [
          {
            testCaseId: 101,
            status: 'PASSED',
            actualOutput: '0 1',
            executionTimeMs: 30,
            hidden: false,
          },
          {
            testCaseId: 102,
            status: 'FAILED',
            actualOutput: '0 0',
            executionTimeMs: 28,
            hidden: false,
          },
          {
            testCaseId: 103,
            status: 'FAILED',
            actualOutput: null,
            executionTimeMs: 25,
            hidden: true,
          },
        ],
      }
      submissionService.createSubmission.mockResolvedValueOnce(wrongAnswerResult)

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByRole('button', { name: /submit solution/i }))

      expect(await screen.findByRole('heading', { name: /wrong answer/i })).toBeInTheDocument()
      expect(screen.getByText(/test cases passed/i)).toHaveTextContent('1 / 3 test cases passed')
    })

    it('renders COMPILE_ERROR verdict with compiler diagnostic output', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      const compileErrorResult = {
        id: 47,
        submissionId: 47,
        problemId: 1,
        language: 'Java',
        status: 'COMPILE_ERROR',
        passedTests: 0,
        totalTests: 3,
        testResults: [
          {
            testCaseId: null,
            status: 'ERROR',
            errorMessage: 'Solution.java:3: error: cannot find symbol\n  symbol: variable targetX',
            hidden: false,
          },
        ],
      }
      submissionService.createSubmission.mockResolvedValueOnce(compileErrorResult)

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByRole('button', { name: /submit solution/i }))

      expect(await screen.findByRole('heading', { name: /compile error/i })).toBeInTheDocument()
      expect(screen.getByText(/cannot find symbol/i)).toBeInTheDocument()
    })

    it('renders TIME_LIMIT_EXCEEDED verdict', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      const timeoutResult = {
        id: 48,
        submissionId: 48,
        problemId: 1,
        language: 'Java',
        status: 'TIME_LIMIT_EXCEEDED',
        executionTimeMs: 10000,
        passedTests: 0,
        totalTests: 3,
        testResults: [
          {
            testCaseId: 101,
            status: 'TIMEOUT',
            errorMessage: 'Execution timed out after 10000ms',
            hidden: false,
          },
        ],
      }
      submissionService.createSubmission.mockResolvedValueOnce(timeoutResult)

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByRole('button', { name: /submit solution/i }))

      expect(await screen.findByRole('heading', { name: /time limit exceeded/i })).toBeInTheDocument()
    })

    it('prevents duplicate submissions while evaluating', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      // Delay response to test disabled state
      let resolveSubmission
      submissionService.createSubmission.mockReturnValueOnce(
        new Promise((res) => {
          resolveSubmission = res
        })
      )

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const submitBtn = screen.getByRole('button', { name: /submit solution/i })
      fireEvent.click(submitBtn)

      // Button should now be disabled and show evaluating state
      expect(submitBtn).toBeDisabled()
      expect(screen.getByText(/evaluating\.\.\./i)).toBeInTheDocument()

      // Resolve the promise
      resolveSubmission({
        id: 49,
        status: 'ACCEPTED',
        passedTests: 5,
        totalTests: 5,
      })

      await waitFor(() => {
        expect(submitBtn).not.toBeDisabled()
      })
    })
  })

  // ============================================================================
  // 4. SECURITY & HIDDEN TEST CASE SAFETY
  // ============================================================================
  describe('Security & Hidden Test Protection', () => {
    it('strictly avoids rendering expected outputs for hidden test cases', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])

      const resultWithHiddenTests = {
        id: 50,
        submissionId: 50,
        problemId: 1,
        language: 'Java',
        status: 'WRONG_ANSWER',
        passedTests: 1,
        totalTests: 2,
        testResults: [
          {
            testCaseId: 101,
            status: 'PASSED',
            actualOutput: '0 1',
            hidden: false,
          },
          {
            testCaseId: 999, // Hidden test case
            status: 'FAILED',
            actualOutput: null,
            hidden: true,
          },
        ],
      }
      submissionService.createSubmission.mockResolvedValueOnce(resultWithHiddenTests)

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByRole('button', { name: /submit solution/i }))

      // Verify hidden label appears
      expect(await screen.findByText(/test case 2 \(hidden\)/i)).toBeInTheDocument()

      // Query all "Expected Output:" labels in the DOM
      const expectedLabels = screen.queryAllByText(/expected output:/i)

      // There should only be 1 "Expected Output:" label (for public Test Case 1), NOT for hidden Test Case 2
      expect(expectedLabels).toHaveLength(1)
    })

    it('redirects unauthenticated user accessing /problems to /login', async () => {
      sessionStorage.clear() // No token

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <Routes>
              <Route
                path="/problems"
                element={
                  <ProtectedRoute>
                    <ProblemsPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      // Should automatically redirect to login
      expect(await screen.findByRole('button', { name: /sign in/i })).toBeInTheDocument()
      expect(screen.queryByText(/coding problems/i)).not.toBeInTheDocument()
    })
  })

  describe('Phase 9.3B — Run Code & Custom Test Cases', () => {
    beforeEach(() => {
      problemService.getProblemById.mockResolvedValue(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValue(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValue([])
    })

    it('renders Run Code button next to Submit Solution in the workspace subheader', async () => {
      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      const runButton = await screen.findByTestId('run-code-button')
      const submitButton = screen.getByTestId('submit-solution-button')

      expect(runButton).toBeInTheDocument()
      expect(runButton).toHaveTextContent(/run code/i)
      expect(submitButton).toBeInTheDocument()
      expect(submitButton).toHaveTextContent(/submit solution/i)
    })

    it('renders Testcase panel with sample testcase selector pills and custom input textarea', async () => {
      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      expect(await screen.findByRole('heading', { name: 'Two Sum' })).toBeInTheDocument()

      // Confirm Testcase tab is active
      const testcaseTab = screen.getByTestId('tab-testcase')
      expect(testcaseTab).toBeInTheDocument()

      // Sample pill: Case 1
      const case1Button = screen.getByRole('button', { name: /case 1/i })
      expect(case1Button).toBeInTheDocument()

      // Custom Input pill
      const customInputButton = screen.getByRole('button', { name: /custom input/i })
      expect(customInputButton).toBeInTheDocument()

      // Input textarea
      const inputArea = screen.getByTestId('testcase-input')
      expect(inputArea).toBeInTheDocument()
      expect(inputArea.value).toBe('2 7 11 15\n9')
    })

    it('allows typing custom input and populates from sample testcase selector', async () => {
      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })
      const inputArea = screen.getByTestId('testcase-input')

      // Switch to custom input
      const customInputButton = screen.getByRole('button', { name: /custom input/i })
      fireEvent.click(customInputButton)

      // Type custom input
      fireEvent.change(inputArea, { target: { value: '3 3\n6' } })
      expect(inputArea.value).toBe('3 3\n6')

      // Click Case 1 to reload sample testcase
      const case1Button = screen.getByRole('button', { name: /case 1/i })
      fireEvent.click(case1Button)
      expect(inputArea.value).toBe('2 7 11 15\n9')
    })

    it('triggers transient Run Code without creating a submission record', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'SUCCESS',
        stdout: '0 1',
        compilerDiagnostics: null,
        runtimeDiagnostics: null,
        executionTimeMs: 42,
        memoryUsedKb: 31200,
      })

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const runButton = screen.getByTestId('run-code-button')
      fireEvent.click(runButton)

      // Confirm codeService.runCode was called with problemId, language, sourceCode, and custom input
      await waitFor(() => {
        expect(codeService.runCode).toHaveBeenCalledTimes(1)
        expect(codeService.runCode).toHaveBeenCalledWith({
          problemId: '1',
          language: 'Java',
          sourceCode: expect.stringContaining('public int[] twoSum'),
          input: '2 7 11 15\n9',
        })
      })

      // Strictly confirm submissionService.createSubmission was NEVER called
      expect(submissionService.createSubmission).not.toHaveBeenCalled()

      // Confirm successful execution results render
      expect(await screen.findByTestId('run-status-banner')).toHaveTextContent(/execution successful/i)
      expect(screen.getByTestId('run-stdout')).toHaveTextContent('0 1')
      expect(screen.getAllByText(/42 ms/)[0]).toBeInTheDocument()
      expect(screen.getAllByText(/31200 KB/)[0]).toBeInTheDocument()
    })

    it('renders compile error diagnostics when Run Code fails to compile', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'COMPILATION_ERROR',
        stdout: '',
        compilerDiagnostics: 'Solution.java:5: error: cannot find symbol\n  symbol: variable nonExistent',
        runtimeDiagnostics: null,
        executionTimeMs: 12,
        memoryUsedKb: 0,
      })

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByTestId('run-code-button'))

      expect(await screen.findByTestId('run-status-banner')).toHaveTextContent(/compile error/i)
      expect(screen.getByTestId('run-compiler-diagnostics')).toHaveTextContent(/cannot find symbol/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('renders runtime error diagnostics when Run Code throws an exception', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'RUNTIME_ERROR',
        stdout: '',
        compilerDiagnostics: null,
        runtimeDiagnostics: 'java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 4',
        executionTimeMs: 35,
        memoryUsedKb: 28400,
      })

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByTestId('run-code-button'))

      expect(await screen.findByTestId('run-status-banner')).toHaveTextContent(/runtime error/i)
      expect(screen.getByTestId('run-runtime-diagnostics')).toHaveTextContent(/ArrayIndexOutOfBoundsException/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('renders timeout verdict when Run Code exceeds time limit', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'TIME_LIMIT_EXCEEDED',
        stdout: '',
        compilerDiagnostics: null,
        runtimeDiagnostics: 'Execution timed out after 5000ms',
        executionTimeMs: 5002,
        memoryUsedKb: 24500,
      })

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      fireEvent.click(screen.getByTestId('run-code-button'))

      expect(await screen.findByTestId('run-status-banner')).toHaveTextContent(/time limit exceeded/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('disables both Run Code and Submit buttons while Run Code is active', async () => {
      let resolveRun
      codeService.runCode.mockReturnValueOnce(
        new Promise((resolve) => {
          resolveRun = resolve
        })
      )

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:problemId" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      const runBtn = screen.getByTestId('run-code-button')
      const submitBtn = screen.getByTestId('submit-solution-button')

      fireEvent.click(runBtn)

      // Both buttons should be disabled and running indicator should show
      expect(runBtn).toBeDisabled()
      expect(submitBtn).toBeDisabled()
      expect(screen.getByText(/running\.\.\./i)).toBeInTheDocument()

      // Resolve the run
      resolveRun({
        status: 'SUCCESS',
        stdout: '0 1',
        compilerDiagnostics: null,
        runtimeDiagnostics: null,
        executionTimeMs: 30,
        memoryUsedKb: 20000,
      })

      await waitFor(() => {
        expect(runBtn).not.toBeDisabled()
        expect(submitBtn).not.toBeDisabled()
      })
    })

    it('never exposes hidden test cases or expected outputs in the testcase selector', async () => {
      problemService.getProblemTestCases.mockResolvedValueOnce([
        { id: 101, problemId: 1, input: '2 7 11 15\n9', expectedOutput: '0 1', hidden: false },
        { id: 102, problemId: 1, input: 'secret_hidden_input', expectedOutput: 'secret_hidden_output', hidden: true },
      ])

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      // Only Case 1 (public) and Custom Input should be present, NOT Case 2 (hidden)
      expect(screen.getByRole('button', { name: /case 1/i })).toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /case 2/i })).not.toBeInTheDocument()

      // Hidden expected output 'secret_hidden_output' must never appear anywhere in the DOM
      expect(screen.queryByText(/secret_hidden_output/)).not.toBeInTheDocument()
      expect(screen.queryByText(/secret_hidden_input/)).not.toBeInTheDocument()
    })

    it('switches between Testcase and Submission Result tabs', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 99,
        problemId: 1,
        status: 'ACCEPTED',
        executionTimeMs: 25,
        memoryUsedKb: 21500,
        passedTests: 2,
        totalTests: 2,
        testResults: [
          { testCaseId: 101, status: 'PASSED', executionTimeMs: 12, hidden: false, input: '2 7 11 15\n9', expectedOutput: '0 1', actualOutput: '0 1' },
          { testCaseId: 102, status: 'PASSED', executionTimeMs: 13, hidden: true, input: null, expectedOutput: null, actualOutput: null },
        ],
      })

      render(
        <MemoryRouter initialEntries={['/problems/1']}>
          <AuthProvider>
            <Routes>
              <Route path="/problems/:id" element={<ProblemWorkspacePage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      await screen.findByRole('heading', { name: 'Two Sum' })

      // Initially Testcase tab is active
      expect(screen.getByTestId('testcase-input')).toBeInTheDocument()

      // Click Submission Result tab
      const submissionTab = screen.getByTestId('tab-submission')
      fireEvent.click(submissionTab)

      // Submission tab view is rendered (initial idle state)
      expect(screen.getByText(/click "submit solution" to evaluate your code/i)).toBeInTheDocument()

      // Click Submit Solution button -> performs submission and displays results
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByText(/accepted/i)).toBeInTheDocument()
      expect(screen.getByText(/2 \/ 2/)).toBeInTheDocument()

      // Switch back to Testcase tab
      const testcaseTab = screen.getByTestId('tab-testcase')
      fireEvent.click(testcaseTab)
      expect(screen.getByTestId('testcase-input')).toBeInTheDocument()
    })
  })

  // ============================================================================
  // PHASE 9.3: PROBLEMS PAGE SOLVED STATUS & FILTERS
  // ============================================================================
  describe('Phase 9.3 — Problems Catalog Solved Status & Advanced Filtering', () => {
    it('displays solved and unsolved indicators accurately on problems list', async () => {
      const mockProblems = [
        { id: 1, title: 'Two Sum', difficulty: 'EASY', category: 'ARRAY', solved: true },
        { id: 2, title: 'Reverse Linked List', difficulty: 'EASY', category: 'LINKED_LIST', solved: false },
      ]
      problemService.getProblems.mockResolvedValue(mockProblems)

      render(
        <MemoryRouter>
          <ProblemsPage />
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText('Two Sum')).toBeInTheDocument()
        expect(screen.getByText('Reverse Linked List')).toBeInTheDocument()

        const solvedIndicator = screen.getByTestId('problem-solved-indicator-1')
        expect(solvedIndicator).toHaveTextContent('✓')

        const unsolvedIndicator = screen.getByTestId('problem-solved-indicator-2')
        expect(unsolvedIndicator).toHaveTextContent('○')
      })
    })

    it('filters problems by status (All / Solved / Unsolved)', async () => {
      const mockProblems = [
        { id: 1, title: 'Two Sum', difficulty: 'EASY', category: 'ARRAY', solved: true },
        { id: 2, title: 'Reverse Linked List', difficulty: 'EASY', category: 'LINKED_LIST', solved: false },
      ]
      problemService.getProblems.mockResolvedValue(mockProblems)

      render(
        <MemoryRouter>
          <ProblemsPage />
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByText('Two Sum')).toBeInTheDocument()
        expect(screen.getByText('Reverse Linked List')).toBeInTheDocument()
      })

      // Click "✓ Solved" filter
      fireEvent.click(screen.getByRole('button', { name: /✓ Solved/i }))

      expect(screen.getByText('Two Sum')).toBeInTheDocument()
      expect(screen.queryByText('Reverse Linked List')).not.toBeInTheDocument()

      // Click "○ Unsolved" filter
      fireEvent.click(screen.getByRole('button', { name: /○ Unsolved/i }))

      expect(screen.queryByText('Two Sum')).not.toBeInTheDocument()
      expect(screen.getByText('Reverse Linked List')).toBeInTheDocument()

      // Click "All" filter
      fireEvent.click(screen.getByRole('button', { name: 'All' }))

      expect(screen.getByText('Two Sum')).toBeInTheDocument()
      expect(screen.getByText('Reverse Linked List')).toBeInTheDocument()
    })
  })

  // ============================================================================
  // PHASE 9.3: DASHBOARD REAL METRICS & RECENT ACTIVITY
  // ============================================================================
  describe('Phase 9.3 — Dashboard Real Data & Recent Activity', () => {
    it('renders real database metrics and eliminates placeholder zeros', async () => {
      const mockProgress = {
        totalSolved: 1,
        totalProblems: 5,
        totalSubmissions: 4,
        acceptedSubmissions: 1,
        acceptanceRate: 25.0,
        currentStreak: 2,
        recentSubmissions: [
          { id: 101, problemId: 1, problemTitle: 'Two Sum', status: 'ACCEPTED', submittedAt: '2026-09-22T12:00:00' },
          { id: 102, problemId: 2, problemTitle: 'Valid Parentheses', status: 'WRONG_ANSWER', submittedAt: '2026-09-22T11:50:00' },
        ],
      }
      progressService.getUserProgress.mockResolvedValue(mockProgress)

      render(
        <MemoryRouter>
          <AuthProvider>
            <DashboardPage />
          </AuthProvider>
        </MemoryRouter>
      )

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-problems-solved')).toHaveTextContent('1')
        expect(screen.getByTestId('dashboard-total-submissions')).toHaveTextContent('4')
        expect(screen.getByTestId('dashboard-acceptance-rate')).toHaveTextContent('25%')

        // Recent activity
        expect(screen.getByText('Two Sum')).toBeInTheDocument()
        expect(screen.getByText('Valid Parentheses')).toBeInTheDocument()
        expect(screen.getByText('✓ Accepted')).toBeInTheDocument()
        expect(screen.getByText('✗ Wrong Answer')).toBeInTheDocument()

        // Quick navigation links
        expect(screen.getByText('Browse Problems')).toBeInTheDocument()
        expect(screen.getByText('Submission History')).toBeInTheDocument()
        expect(screen.getByText('View Progress')).toBeInTheDocument()
      })
    })
  })
})
