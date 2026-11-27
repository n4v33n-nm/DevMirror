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
  default: ({ value, onChange, language }) => (
    <textarea
      data-testid="monaco-mock-editor"
      data-language={language}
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

    it('handles 100 problems and pagination properly', async () => {
      const hundredProblems = Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        title: `Problem ${i + 1}`,
        difficulty: i < 36 ? 'EASY' : i < 95 ? 'MEDIUM' : 'HARD',
        category: i % 2 === 0 ? 'ARRAY' : 'STRING',
        description: `Description for problem ${i + 1}`,
        starterCode: 'class Solution {}',
        constraints: '1 <= n <= 10^4',
        solved: i < 5,
      }))

      problemService.getProblems.mockResolvedValueOnce(hundredProblems)

      render(
        <MemoryRouter initialEntries={['/problems']}>
          <AuthProvider>
            <ProblemsPage />
          </AuthProvider>
        </MemoryRouter>
      )

      expect(await screen.findByText('Problem 1')).toBeInTheDocument()
      expect(screen.getByText('Problem 20')).toBeInTheDocument()
      expect(screen.queryByText('Problem 21')).not.toBeInTheDocument()

      // Next page
      const nextBtn = screen.getByRole('button', { name: /next →/i })
      fireEvent.click(nextBtn)

      expect(screen.getByText('Problem 21')).toBeInTheDocument()
      expect(screen.queryByText('Problem 1')).not.toBeInTheDocument()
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
          availableLanguages={['Java', 'Python', 'C++', 'C', 'JavaScript']}
          disabled={false}
        />
      )

      const select = screen.getByRole('combobox', { name: /programming language/i })
      expect(select).toBeInTheDocument()
      expect(select).toHaveValue('Java')
      expect(select).not.toBeDisabled()
      expect(screen.getByLabelText(/language:/i)).toBe(select)

      const options = screen.getAllByRole('option')
      expect(options).toHaveLength(5)
      expect(options.map(o => o.value)).toEqual(['Java', 'Python', 'C++', 'C', 'JavaScript'])

      fireEvent.change(select, { target: { value: 'Python' } })
      expect(handleLanguageChange).toHaveBeenCalledWith('Python')

      rerender(
        <LanguageSelector
          selectedLanguage="Python"
          onLanguageChange={handleLanguageChange}
          availableLanguages={['Java', 'Python', 'C++', 'C', 'JavaScript']}
          disabled={true}
        />
      )
      expect(select).toBeDisabled()
      expect(select).toHaveValue('Python')
    })

    it('renders language selector, supports all 5 languages, switches templates and preserves edited code across language switches', async () => {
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

      // Verify all 5 languages are available in the dropdown
      const options = screen.getAllByRole('option')
      expect(options).toHaveLength(5)
      expect(options.map(o => o.value)).toEqual(['Java', 'Python', 'C++', 'C', 'JavaScript'])

      // Check default editor language and code
      const editor = screen.getByTestId('monaco-mock-editor')
      expect(editor).toHaveAttribute('data-language', 'java')
      expect(editor.value).toContain('public int[] twoSum')

      // Switch to Python
      fireEvent.change(select, { target: { value: 'Python' } })
      expect(select).toHaveValue('Python')
      expect(editor).toHaveAttribute('data-language', 'python')
      expect(editor.value).toContain('def twoSum')

      // Type custom Python code
      const customPython = 'class Solution:\n    def twoSum(self, nums, target):\n        return [0, 1]'
      fireEvent.change(editor, { target: { value: customPython } })
      expect(editor.value).toBe(customPython)

      // Switch to C++
      fireEvent.change(select, { target: { value: 'C++' } })
      expect(select).toHaveValue('C++')
      expect(editor).toHaveAttribute('data-language', 'cpp')
      expect(editor.value).toContain('vector<int>')

      // Switch back to Python and verify custom typed code is preserved
      fireEvent.change(select, { target: { value: 'Python' } })
      expect(select).toHaveValue('Python')
      expect(editor).toHaveAttribute('data-language', 'python')
      expect(editor.value).toBe(customPython)

      // Test reset button resets back to default Python template
      const resetBtn = screen.getByRole('button', { name: /reset/i })
      fireEvent.click(resetBtn)
      expect(editor.value).toContain('def twoSum')
      expect(editor.value).not.toBe(customPython)
    })

    it('submits solution using the selected language from React state', async () => {
      problemService.getProblemById.mockResolvedValueOnce(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValueOnce(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValueOnce([])
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 77,
        status: 'ACCEPTED',
        language: 'Python',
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
      fireEvent.change(select, { target: { value: 'Python' } })
      expect(select).toHaveValue('Python')

      const submitBtn = screen.getByRole('button', { name: /submit solution/i })
      fireEvent.click(submitBtn)

      await waitFor(() => {
        expect(submissionService.createSubmission).toHaveBeenCalledWith(
          expect.objectContaining({
            problemId: '1',
            language: 'Python',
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

    it('triggers transient Run Code without creating a submission record and renders Accepted status (Case A: output "-1")', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'ACCEPTED',
        output: '-1',
        compilerOutput: null,
        errorMessage: null,
        executionTimeMs: 160,
        memoryUsedKb: 35188,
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

      // Confirm codeService.runCode was called exactly once with problemId, language, sourceCode, and custom input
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

      // Confirm Accepted execution results render (NOT Runtime Error)
      const banner = await screen.findByTestId('run-status-banner')
      expect(banner).toHaveTextContent(/accepted/i)
      expect(banner).not.toHaveTextContent(/runtime error/i)
      expect(screen.getByTestId('run-stdout')).toHaveTextContent('-1')
      expect(screen.getAllByText(/160 ms/)[0]).toBeInTheDocument()
      expect(screen.getAllByText(/35188 KB/)[0]).toBeInTheDocument()
    })

    it('renders Wrong Answer verdict when Run Code returns WRONG_ANSWER (Case B: output "5")', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'WRONG_ANSWER',
        output: '5',
        compilerOutput: null,
        errorMessage: null,
        executionTimeMs: 100,
        memoryUsedKb: 20000,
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

      const banner = await screen.findByTestId('run-status-banner')
      expect(banner).toHaveTextContent(/wrong answer/i)
      expect(banner).not.toHaveTextContent(/runtime error/i)
      expect(screen.getByTestId('run-stdout')).toHaveTextContent('5')
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('renders Compile Error diagnostics when Run Code fails to compile (Case C: COMPILE_ERROR)', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'COMPILE_ERROR',
        output: '',
        compilerOutput: 'compilation failed',
        errorMessage: null,
        executionTimeMs: 50,
        memoryUsedKb: 10000,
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

      const banner = await screen.findByTestId('run-status-banner')
      expect(banner).toHaveTextContent(/compile error/i)
      expect(screen.getByTestId('run-compiler-diagnostics')).toHaveTextContent(/compilation failed/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('renders Runtime Error diagnostics when Run Code throws an exception (Case D: RUNTIME_ERROR)', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'RUNTIME_ERROR',
        output: '',
        compilerOutput: null,
        errorMessage: 'Runtime exception',
        executionTimeMs: 50,
        memoryUsedKb: 10000,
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

      const banner = await screen.findByTestId('run-status-banner')
      expect(banner).toHaveTextContent(/runtime error/i)
      expect(screen.getByTestId('run-runtime-diagnostics')).toHaveTextContent(/Runtime exception/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('renders timeout verdict when Run Code exceeds time limit (Case E: TIME_LIMIT_EXCEEDED)', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'TIME_LIMIT_EXCEEDED',
        output: '',
        compilerOutput: null,
        errorMessage: 'Execution timed out',
        executionTimeMs: 3000,
        memoryUsedKb: 20000,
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

      const banner = await screen.findByTestId('run-status-banner')
      expect(banner).toHaveTextContent(/time limit exceeded/i)
      expect(screen.getByTestId('run-runtime-diagnostics')).toHaveTextContent(/Execution timed out/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('renders Execution Error when Run Code returns ERROR status', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'ERROR',
        output: '',
        compilerOutput: null,
        errorMessage: 'Internal infrastructure error',
        executionTimeMs: 10,
        memoryUsedKb: 5000,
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

      const banner = await screen.findByTestId('run-status-banner')
      expect(banner).toHaveTextContent(/execution error/i)
      expect(banner).not.toHaveTextContent(/runtime error/i)
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
    })

    it('clears previous run result when a new Run Code request is initiated', async () => {
      // First run: returns RUNTIME_ERROR
      codeService.runCode.mockResolvedValueOnce({
        status: 'RUNTIME_ERROR',
        output: '',
        compilerOutput: null,
        errorMessage: 'Initial runtime failure',
        executionTimeMs: 40,
        memoryUsedKb: 12000,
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

      const banner1 = await screen.findByTestId('run-status-banner')
      expect(banner1).toHaveTextContent(/runtime error/i)

      // Second run: returns ACCEPTED
      codeService.runCode.mockResolvedValueOnce({
        status: 'ACCEPTED',
        output: '42',
        compilerOutput: null,
        errorMessage: null,
        executionTimeMs: 80,
        memoryUsedKb: 15000,
      })

      fireEvent.click(runButton)

      const banner2 = await screen.findByTestId('run-status-banner')
      expect(banner2).toHaveTextContent(/accepted/i)
      expect(banner2).not.toHaveTextContent(/runtime error/i)
      expect(screen.getByTestId('run-stdout')).toHaveTextContent('42')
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

      expect(await screen.findByRole('heading', { name: /accepted/i })).toBeInTheDocument()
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

  // ============================================================================
  // PHASE 9.4: LEETCODE-STYLE TESTCASE EVALUATION PANEL
  // ============================================================================
  describe('Phase 9.4 — LeetCode-Style Testcase Evaluation Panel', () => {
    beforeEach(() => {
      problemService.getProblemById.mockResolvedValue(mockProblems[0])
      problemService.getProblemTestCases.mockResolvedValue(mockTestCases)
      submissionService.getUserSubmissions.mockResolvedValue([])
    })

    it('1. Accepted testcase: renders Accepted status badge and matching I/O', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 201,
        problemId: 1,
        status: 'ACCEPTED',
        executionTimeMs: 40,
        passedTests: 1,
        totalTests: 1,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '"()"',
            actualOutput: 'True',
            expectedOutput: 'True',
            executionTimeMs: 40,
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByRole('heading', { name: /accepted/i })).toBeInTheDocument()
      expect(screen.getByTestId('test-case-pill-1')).toHaveTextContent(/accepted/i)
      expect(screen.getByTestId('selected-case-input')).toHaveTextContent('"()"')
      expect(screen.getByTestId('selected-case-actual-output')).toHaveTextContent('True')
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('True')
    })

    it('2. Wrong Answer testcase: renders Wrong Answer status badge and mismatching I/O', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 202,
        problemId: 1,
        status: 'WRONG_ANSWER',
        executionTimeMs: 45,
        passedTests: 0,
        totalTests: 1,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'WRONG_ANSWER',
            input: '"()"',
            actualOutput: 'False',
            expectedOutput: 'True',
            executionTimeMs: 45,
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByRole('heading', { name: /wrong answer/i })).toBeInTheDocument()
      expect(screen.getByTestId('test-case-pill-1')).toHaveTextContent(/wrong answer/i)
      expect(screen.getByTestId('selected-case-input')).toHaveTextContent('"()"')
      expect(screen.getByTestId('selected-case-actual-output')).toHaveTextContent('False')
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('True')
    })

    it('3. Mixed testcase results: displays all testcases and allows switching between cases', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 203,
        problemId: 1,
        status: 'WRONG_ANSWER',
        executionTimeMs: 120,
        passedTests: 2,
        totalTests: 3,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '"()"',
            actualOutput: 'True',
            expectedOutput: 'True',
            hidden: false,
          },
          {
            testCaseNumber: 2,
            testCaseId: 102,
            status: 'WRONG_ANSWER',
            input: '"()[]{}"',
            actualOutput: 'False',
            expectedOutput: 'True',
            hidden: false,
          },
          {
            testCaseNumber: 3,
            testCaseId: 103,
            status: 'PASSED',
            input: '"(]"',
            actualOutput: 'False',
            expectedOutput: 'False',
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByRole('heading', { name: /wrong answer/i })).toBeInTheDocument()
      expect(screen.getByText(/2 \/ 3/)).toBeInTheDocument()

      // Confirm all 3 case pills exist with individual status
      expect(screen.getByTestId('test-case-pill-1')).toHaveTextContent(/accepted/i)
      expect(screen.getByTestId('test-case-pill-2')).toHaveTextContent(/wrong answer/i)
      expect(screen.getByTestId('test-case-pill-3')).toHaveTextContent(/accepted/i)

      // Initially Case 1 is selected
      expect(screen.getByTestId('selected-case-input')).toHaveTextContent('"()"')

      // Switch to Case 2
      fireEvent.click(screen.getByTestId('test-case-pill-2'))
      expect(screen.getByTestId('selected-case-input')).toHaveTextContent('"()[]{}"')
      expect(screen.getByTestId('selected-case-actual-output')).toHaveTextContent('False')
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('True')

      // Switch to Case 3
      fireEvent.click(screen.getByTestId('test-case-pill-3'))
      expect(screen.getByTestId('selected-case-input')).toHaveTextContent('"(]"')
      expect(screen.getByTestId('selected-case-actual-output')).toHaveTextContent('False')
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('False')
    })

    it('4. Public expected output displayed: shows expected value for public testcases', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 204,
        problemId: 1,
        status: 'ACCEPTED',
        passedTests: 1,
        totalTests: 1,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '2 7 11 15\n9',
            actualOutput: '0 1',
            expectedOutput: '0 1',
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByRole('heading', { name: /accepted/i })).toBeInTheDocument()
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('0 1')
    })

    it('5. Hidden expected output not displayed: displays "Hidden" for hidden testcases', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 205,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 0,
        totalTests: 2,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '2 7 11 15\n9',
            actualOutput: '0 1',
            expectedOutput: '0 1',
            hidden: false,
          },
          {
            testCaseNumber: 2,
            testCaseId: 102,
            status: 'WRONG_ANSWER',
            input: '...',
            actualOutput: 'False',
            expectedOutput: null,
            hidden: true,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByRole('heading', { name: /wrong answer/i })).toBeInTheDocument()

      // Switch to hidden Case 2
      fireEvent.click(screen.getByTestId('test-case-pill-2'))

      // Must display "Hidden" and not expose database expected output
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('Hidden')
      expect(screen.queryByText('super_secret_expected_output')).not.toBeInTheDocument()
    })

    it('6. Overall verdict calculated and displayed correctly', async () => {
      // All pass -> ACCEPTED
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 206,
        problemId: 1,
        status: 'ACCEPTED',
        passedTests: 3,
        totalTests: 3,
        testResults: [
          { testCaseNumber: 1, status: 'PASSED', hidden: false, actualOutput: '0 1', expectedOutput: '0 1' },
          { testCaseNumber: 2, status: 'PASSED', hidden: false, actualOutput: '1 2', expectedOutput: '1 2' },
          { testCaseNumber: 3, status: 'PASSED', hidden: true, actualOutput: '2 3', expectedOutput: null },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      expect(await screen.findByRole('heading', { name: /accepted/i })).toBeInTheDocument()
      expect(screen.getByText(/test cases passed/i)).toHaveTextContent('3 / 3 test cases passed')
    })
  })

  describe('Phase 9.3 — LeetCode-Style Testcase Evaluation & UI State Integrity', () => {
    it('1. Case with ACCEPTED displays ✓ Accepted in Testcase tab', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 301,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 1,
        totalTests: 2,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '2 7 11 15\n9',
            actualOutput: '0 1',
            expectedOutput: '0 1',
            hidden: false,
            executionTimeMs: 45,
            memoryUsedKb: 8192,
          },
          {
            testCaseNumber: 2,
            testCaseId: 102,
            status: 'WRONG_ANSWER',
            input: '3 2 4\n6',
            actualOutput: '0',
            expectedOutput: '1 2',
            hidden: false,
            executionTimeMs: 50,
            memoryUsedKb: 8808,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      // Switch to Testcase tab
      fireEvent.click(screen.getByTestId('tab-testcase'))

      // Click Case 1 (Accepted)
      fireEvent.click(screen.getByTestId('case-button-1'))

      const banner = screen.getByTestId('testcase-status-banner')
      expect(banner).toHaveTextContent(/accepted/i)
      expect(banner).not.toHaveTextContent(/wrong answer/i)
    })

    it('2. Case with WRONG_ANSWER displays ✗ Wrong Answer in Testcase tab', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 302,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 1,
        totalTests: 2,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '2 7 11 15\n9',
            actualOutput: '0 1',
            expectedOutput: '0 1',
            hidden: false,
          },
          {
            testCaseNumber: 2,
            testCaseId: 102,
            status: 'WRONG_ANSWER',
            input: '3 2 4\n6',
            actualOutput: '0',
            expectedOutput: '1 2',
            hidden: false,
            executionTimeMs: 50,
            memoryUsedKb: 8808,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      // Switch to Testcase tab
      fireEvent.click(screen.getByTestId('tab-testcase'))

      // Case 2 is selected (or select it explicitly)
      fireEvent.click(screen.getByTestId('case-button-2'))

      const banner = screen.getByTestId('testcase-status-banner')
      expect(banner).toHaveTextContent(/wrong answer/i)
      expect(banner).not.toHaveTextContent(/accepted/i)
    })

    it('3. Wrong testcase displays Your Output', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 303,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 0,
        totalTests: 1,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'WRONG_ANSWER',
            input: 'pwwkew',
            actualOutput: '0',
            expectedOutput: '3',
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      fireEvent.click(screen.getByTestId('tab-testcase'))
      fireEvent.click(screen.getByTestId('case-button-1'))

      expect(screen.getByText(/your output:/i)).toBeInTheDocument()
      expect(screen.getByTestId('testcase-actual-output')).toHaveTextContent('0')
    })

    it('4. Public testcase displays Expected Output', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 304,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 0,
        totalTests: 1,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'WRONG_ANSWER',
            input: 'pwwkew',
            actualOutput: '0',
            expectedOutput: '3',
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      fireEvent.click(screen.getByTestId('tab-testcase'))
      fireEvent.click(screen.getByTestId('case-button-1'))

      expect(screen.getByText(/expected:/i)).toBeInTheDocument()
      expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('3')
    })

    it('5. Hidden testcase does NOT display Expected Output', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 305,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 1,
        totalTests: 2,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: '2 7 11 15\n9',
            actualOutput: '0 1',
            expectedOutput: '0 1',
            hidden: false,
          },
          {
            testCaseNumber: 2,
            testCaseId: 102,
            status: 'WRONG_ANSWER',
            input: null,
            actualOutput: '0',
            expectedOutput: null,
            hidden: true,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      fireEvent.click(screen.getByTestId('tab-testcase'))
      fireEvent.click(screen.getByTestId('case-button-2'))

      // Expect "Hidden" to be rendered in expected output, and no database expected value leaked
      expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('Hidden')
      expect(screen.queryByText('super_secret_expected_output')).not.toBeInTheDocument()
    })

    it('6. Case buttons show individual pass/fail state', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 306,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 2,
        totalTests: 3,
        testResults: [
          { testCaseNumber: 1, testCaseId: 101, status: 'PASSED', hidden: false, actualOutput: '3', expectedOutput: '3' },
          { testCaseNumber: 2, testCaseId: 102, status: 'PASSED', hidden: false, actualOutput: '1', expectedOutput: '1' },
          { testCaseNumber: 3, testCaseId: 103, status: 'WRONG_ANSWER', hidden: false, actualOutput: '0', expectedOutput: '3' },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      fireEvent.click(screen.getByTestId('tab-testcase'))

      const btn1 = screen.getByTestId('case-button-1')
      const btn2 = screen.getByTestId('case-button-2')
      const btn3 = screen.getByTestId('case-button-3')

      expect(btn1).toHaveTextContent(/case 1/i)
      expect(btn1).toHaveTextContent(/✓/i)

      expect(btn2).toHaveTextContent(/case 2/i)
      expect(btn2).toHaveTextContent(/✓/i)

      expect(btn3).toHaveTextContent(/case 3/i)
      expect(btn3).toHaveTextContent(/✗/i)
    })

    it('7. Overall Submission Result becomes WRONG_ANSWER when any testcase fails', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 307,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 2,
        totalTests: 3,
        testResults: [
          { testCaseNumber: 1, status: 'PASSED', hidden: false, actualOutput: '3', expectedOutput: '3' },
          { testCaseNumber: 2, status: 'PASSED', hidden: false, actualOutput: '1', expectedOutput: '1' },
          { testCaseNumber: 3, status: 'WRONG_ANSWER', hidden: false, actualOutput: '0', expectedOutput: '3' },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))

      // Submission tab shows Wrong Answer heading
      expect(await screen.findByRole('heading', { name: /wrong answer/i })).toBeInTheDocument()

      // In Testcase tab, overall result is also displayed as Wrong Answer
      fireEvent.click(screen.getByTestId('tab-testcase'))
      expect(screen.getByTestId('overall-submission-result')).toHaveTextContent(/wrong answer/i)
    })

    it('8. Run Code ACCEPTED must not automatically mean the solution is correct', async () => {
      codeService.runCode.mockResolvedValueOnce({
        status: 'ACCEPTED',
        output: '0',
        compilerOutput: null,
        errorMessage: null,
        executionTimeMs: 50,
        memoryUsedKb: 8808,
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

      // User runs code
      fireEvent.click(screen.getByTestId('run-code-button'))

      const runBanner = await screen.findByTestId('run-status-banner')
      expect(runBanner).toHaveTextContent(/accepted/i)

      // Submission was not triggered and problem is not solved
      expect(submissionService.createSubmission).not.toHaveBeenCalled()
      expect(screen.queryByText(/✓ solved/i)).not.toBeInTheDocument()
      expect(screen.queryByTestId('overall-submission-result')).not.toBeInTheDocument()

      // User submits the logically incorrect solution
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 308,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 0,
        totalTests: 1,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'WRONG_ANSWER',
            input: 'pwwkew',
            actualOutput: '0',
            expectedOutput: '3',
            hidden: false,
            executionTimeMs: 50,
            memoryUsedKb: 8808,
          },
        ],
      })

      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      // Switch to Testcase tab
      fireEvent.click(screen.getByTestId('tab-testcase'))
      fireEvent.click(screen.getByTestId('case-button-1'))

      // Must display Wrong Answer, NOT the prior Run Code Accepted banner
      const evalBanner = screen.getByTestId('testcase-status-banner')
      expect(evalBanner).toHaveTextContent(/wrong answer/i)
      expect(evalBanner).not.toHaveTextContent(/✓ accepted/i)
      expect(screen.getByTestId('testcase-actual-output')).toHaveTextContent('0')
      expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('3')
    })

    it('9. Submission Result and Testcase section must use the same authoritative evaluation data', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 309,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 1,
        totalTests: 2,
        testResults: [
          {
            testCaseNumber: 1,
            testCaseId: 101,
            status: 'PASSED',
            input: 'abcabcbb',
            actualOutput: '3',
            expectedOutput: '3',
            hidden: false,
          },
          {
            testCaseNumber: 2,
            testCaseId: 102,
            status: 'WRONG_ANSWER',
            input: 'pwwkew',
            actualOutput: '0',
            expectedOutput: '3',
            hidden: false,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      // Verify in Submission tab: Case 2 is Wrong Answer
      fireEvent.click(screen.getByTestId('test-case-pill-2'))
      expect(screen.getByTestId('selected-case-actual-output')).toHaveTextContent('0')
      expect(screen.getByTestId('selected-case-expected-output')).toHaveTextContent('3')

      // Switch to Testcase tab: Case 2 is also Wrong Answer with identical authoritative values
      fireEvent.click(screen.getByTestId('tab-testcase'))
      fireEvent.click(screen.getByTestId('case-button-2'))

      expect(screen.getByTestId('testcase-status-banner')).toHaveTextContent(/wrong answer/i)
      expect(screen.getByTestId('testcase-actual-output')).toHaveTextContent('0')
      expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('3')
    })

    it('10. Regression Test: Testcase section displays Wrong Answer, actual 0, expected 3, and does NOT contain Accepted when solution is wrong', async () => {
      submissionService.createSubmission.mockResolvedValueOnce({
        id: 310,
        problemId: 1,
        status: 'WRONG_ANSWER',
        passedTests: 0,
        totalTests: 1,
        testCases: [
          {
            testCaseNumber: 3,
            testCaseId: 103,
            status: 'WRONG_ANSWER',
            input: 'pwwkew',
            actualOutput: '0',
            expectedOutput: '3',
            hidden: false,
            executionTimeMs: 42,
            memoryUsedKb: 8900,
          },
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
      fireEvent.click(screen.getByTestId('submit-solution-button'))
      await screen.findByRole('heading', { name: /wrong answer/i })

      // Switch to Testcase tab
      fireEvent.click(screen.getByTestId('tab-testcase'))
      fireEvent.click(screen.getByTestId('case-button-3'))

      // Assert UI contains: Wrong Answer, 0, 3
      const banner = screen.getByTestId('testcase-status-banner')
      expect(banner).toHaveTextContent(/wrong answer/i)
      expect(banner).not.toHaveTextContent(/accepted/i)

      expect(screen.getByTestId('testcase-actual-output')).toHaveTextContent('0')
      expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('3')

      // Case button must show ✗ indicator and NOT Accepted
      const caseBtn = screen.getByTestId('case-button-3')
      expect(caseBtn).toHaveTextContent('✗')
      expect(caseBtn).not.toHaveTextContent('✓')
    })

    describe('Required Judging & UI Indicator Suite', () => {
      it('1. ACCEPTED shows ✓ and 3. Case button shows ✓ for correct case', async () => {
        submissionService.createSubmission.mockResolvedValueOnce({
          id: 401,
          problemId: 1,
          status: 'ACCEPTED',
          passedTests: 1,
          totalTests: 1,
          testCases: [
            {
              testCaseNumber: 1,
              testCaseId: 101,
              status: 'ACCEPTED',
              input: '5 5',
              actualOutput: '0',
              expectedOutput: '0',
              hidden: false,
            },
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
        fireEvent.click(screen.getByTestId('submit-solution-button'))
        await screen.findByRole('heading', { name: /accepted/i })

        fireEvent.click(screen.getByTestId('tab-testcase'))
        const caseBtn = screen.getByTestId('case-button-1')
        expect(caseBtn).toHaveTextContent('✓')
        expect(caseBtn).toHaveTextContent('Case 1')

        const banner = screen.getByTestId('testcase-status-banner')
        expect(banner).toHaveTextContent('✓')
        expect(banner).toHaveTextContent(/accepted/i)
      })

      it('2. WRONG_ANSWER shows ✗ and 4. Case button shows ✗ for wrong case', async () => {
        submissionService.createSubmission.mockResolvedValueOnce({
          id: 402,
          problemId: 1,
          status: 'WRONG_ANSWER',
          passedTests: 0,
          totalTests: 1,
          testCases: [
            {
              testCaseNumber: 1,
              testCaseId: 101,
              status: 'WRONG_ANSWER',
              input: '5 5',
              actualOutput: '-1',
              expectedOutput: '0',
              hidden: false,
            },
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
        fireEvent.click(screen.getByTestId('submit-solution-button'))
        await screen.findByRole('heading', { name: /wrong answer/i })

        fireEvent.click(screen.getByTestId('tab-testcase'))
        const caseBtn = screen.getByTestId('case-button-1')
        expect(caseBtn).toHaveTextContent('✗')
        expect(caseBtn).toHaveTextContent('Case 1')

        const banner = screen.getByTestId('testcase-status-banner')
        expect(banner).toHaveTextContent('✗')
        expect(banner).toHaveTextContent(/wrong answer/i)
      })

      it('5. Wrong case shows: Your Output and Expected Output', async () => {
        submissionService.createSubmission.mockResolvedValueOnce({
          id: 403,
          problemId: 1,
          status: 'WRONG_ANSWER',
          passedTests: 0,
          totalTests: 1,
          testCases: [
            {
              testCaseNumber: 1,
              testCaseId: 101,
              status: 'WRONG_ANSWER',
              input: '5 5',
              actualOutput: '-1',
              expectedOutput: '0',
              hidden: false,
            },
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
        fireEvent.click(screen.getByTestId('submit-solution-button'))
        await screen.findByRole('heading', { name: /wrong answer/i })

        fireEvent.click(screen.getByTestId('tab-testcase'))
        expect(screen.getByText(/your output:/i)).toBeInTheDocument()
        expect(screen.getByText(/expected output:/i)).toBeInTheDocument()
        expect(screen.getByTestId('testcase-actual-output')).toHaveTextContent('-1')
        expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('0')
      })

      it('6. Hidden expected output is never exposed', async () => {
        submissionService.createSubmission.mockResolvedValueOnce({
          id: 404,
          problemId: 1,
          status: 'WRONG_ANSWER',
          passedTests: 0,
          totalTests: 1,
          testCases: [
            {
              testCaseNumber: 1,
              testCaseId: 101,
              status: 'WRONG_ANSWER',
              input: '...',
              actualOutput: '-1',
              expectedOutput: null,
              hidden: true,
            },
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
        fireEvent.click(screen.getByTestId('submit-solution-button'))
        await screen.findByRole('heading', { name: /wrong answer/i })

        fireEvent.click(screen.getByTestId('tab-testcase'))
        expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('Hidden')
        expect(screen.queryByText('super-secret-expected')).not.toBeInTheDocument()
      })

      it('7. Custom Run with no expected output shows: ✓ Run Succeeded, NOT: ✓ Accepted', async () => {
        codeService.runCode.mockResolvedValueOnce({
          status: 'EXECUTED',
          verdict: 'EXECUTED',
          executionStatus: 'SUCCEEDED',
          actualOutput: 'custom-output-data',
          expectedOutput: null,
          executionTimeMs: 120,
          memoryUsedKb: 25000,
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
        fireEvent.click(screen.getByTestId('tab-testcase'))
        fireEvent.click(screen.getByTestId('case-button-custom'))

        fireEvent.click(screen.getByTestId('run-code-button'))

        const runBanner = await screen.findByTestId('run-status-banner')
        expect(runBanner).toHaveTextContent(/✓ run succeeded/i)
        expect(runBanner).not.toHaveTextContent(/accepted/i)
        expect(screen.getByTestId('run-stdout')).toHaveTextContent('custom-output-data')
      })

      it('8. Wrong output -1 vs expected 0 must display: ✗ Wrong Answer', async () => {
        codeService.runCode.mockResolvedValueOnce({
          status: 'WRONG_ANSWER',
          verdict: 'WRONG_ANSWER',
          executionStatus: 'SUCCEEDED',
          actualOutput: '-1',
          expectedOutput: '0',
          executionTimeMs: 260,
          memoryUsedKb: 35316,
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
        fireEvent.click(screen.getByTestId('tab-testcase'))
        fireEvent.click(screen.getByTestId('case-button-1'))

        fireEvent.click(screen.getByTestId('run-code-button'))

        const banner = await screen.findByTestId('testcase-status-banner')
        expect(banner).toHaveTextContent(/✗ wrong answer/i)
        expect(banner).not.toHaveTextContent(/accepted/i)
        expect(banner).not.toHaveTextContent(/run succeeded/i)
        expect(screen.getByTestId('testcase-actual-output')).toHaveTextContent('-1')
        expect(screen.getByTestId('testcase-expected-output')).toHaveTextContent('0')
      })
    })
  })
})
