import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import DashboardPage from '../pages/DashboardPage'
import ProgressPage from '../pages/ProgressPage'
import analyticsService from '../services/analyticsService'
import submissionService from '../services/submissionService'
import { AuthContext } from '../context/AuthContext'

vi.mock('../services/analyticsService', () => ({
  default: {
    getAnalytics: vi.fn(),
  },
  analyticsService: {
    getAnalytics: vi.fn(),
  },
}))

vi.mock('../services/submissionService', () => ({
  default: {
    getUserSubmissions: vi.fn(),
  },
  submissionService: {
    getUserSubmissions: vi.fn(),
  },
}))

describe('Phase 10 — Developer Analytics Engine Frontend Test Suite', () => {
  const mockAuthContext = {
    user: { id: 1, name: 'Alice Developer', email: 'alice@example.com' },
    isAuthenticated: true,
  }

  const mockAnalyticsData = {
    overall: {
      totalSubmissions: 30,
      totalProblemsAttempted: 15,
      totalProblemsSolved: 10,
      acceptanceRate: 66.7,
      averageAttemptsPerSolvedProblem: 2.1,
      averageExecutionTimeMs: 42.5,
      averageMemoryUsedKb: 14500.0,
    },
    difficulty: [
      { difficulty: 'EASY', attempted: 8, solved: 7, acceptanceRate: 87.5, totalProblems: 20 },
      { difficulty: 'MEDIUM', attempted: 5, solved: 3, acceptanceRate: 60.0, totalProblems: 30 },
      { difficulty: 'HARD', attempted: 2, solved: 0, acceptanceRate: 0.0, totalProblems: 15 },
    ],
    categories: [
      { category: 'ARRAY', attempted: 6, solved: 5, acceptanceRate: 83.3, totalProblems: 10 },
      { category: 'STRING', attempted: 4, solved: 3, acceptanceRate: 75.0, totalProblems: 8 },
      { category: 'LINKED_LIST', attempted: 3, solved: 2, acceptanceRate: 66.7, totalProblems: 6 },
    ],
    submissionOutcomes: [
      { status: 'ACCEPTED', count: 20 },
      { status: 'WRONG_ANSWER', count: 6 },
      { status: 'COMPILE_ERROR', count: 2 },
      { status: 'RUNTIME_ERROR', count: 1 },
      { status: 'TIME_LIMIT_EXCEEDED', count: 1 },
      { status: 'ERROR', count: 0 },
    ],
    activity: {
      submissionsToday: 4,
      submissionsThisWeek: 12,
      submissionsThisMonth: 30,
      problemsSolvedToday: 2,
      problemsSolvedThisWeek: 6,
      problemsSolvedThisMonth: 10,
    },
    streak: {
      currentStreak: 5,
      longestStreak: 8,
    },
    weeklyActivity: [
      { date: '2026-09-17', submissions: 2, solved: 1 },
      { date: '2026-09-18', submissions: 3, solved: 1 },
      { date: '2026-09-19', submissions: 0, solved: 0 },
      { date: '2026-09-20', submissions: 1, solved: 1 },
      { date: '2026-09-21', submissions: 2, solved: 1 },
      { date: '2026-09-22', submissions: 0, solved: 0 },
      { date: '2026-09-23', submissions: 4, solved: 2 },
    ],
  }

  const mockSubmissions = [
    {
      id: 101,
      problemId: 1,
      problemTitle: 'Two Sum',
      status: 'ACCEPTED',
      submittedAt: new Date().toISOString(),
    },
    {
      id: 102,
      problemId: 2,
      problemTitle: 'Valid Parentheses',
      status: 'WRONG_ANSWER',
      submittedAt: new Date(Date.now() - 3600000).toISOString(),
    },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('DashboardPage (/dashboard)', () => {
    it('renders real analytics KPIs on the dashboard', async () => {
      analyticsService.getAnalytics.mockResolvedValue(mockAnalyticsData)
      submissionService.getUserSubmissions.mockResolvedValue(mockSubmissions)

      render(
        <AuthContext.Provider value={mockAuthContext}>
          <MemoryRouter>
            <DashboardPage />
          </MemoryRouter>
        </AuthContext.Provider>
      )

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-problems-solved')).toHaveTextContent('10')
        expect(screen.getByTestId('dashboard-total-submissions')).toHaveTextContent('30')
        expect(screen.getByTestId('dashboard-acceptance-rate')).toHaveTextContent('66.7%')
        expect(screen.getByText('5')).toBeInTheDocument()
        expect(screen.getByText('days')).toBeInTheDocument()
        expect(screen.getByText(/Best streak: 8 days/i)).toBeInTheDocument()
      })
    })

    it('renders difficulty and category cards on dashboard', async () => {
      analyticsService.getAnalytics.mockResolvedValue(mockAnalyticsData)
      submissionService.getUserSubmissions.mockResolvedValue(mockSubmissions)

      render(
        <AuthContext.Provider value={mockAuthContext}>
          <MemoryRouter>
            <DashboardPage />
          </MemoryRouter>
        </AuthContext.Provider>
      )

      await waitFor(() => {
        expect(screen.getByText('EASY')).toBeInTheDocument()
        expect(screen.getByText('MEDIUM')).toBeInTheDocument()
        expect(screen.getByText('HARD')).toBeInTheDocument()
        expect(screen.getByText('Arrays')).toBeInTheDocument()
        expect(screen.getByText('5 solved')).toBeInTheDocument()
      })
    })

    it('renders empty state for a brand-new user with zero submissions', async () => {
      const zeroAnalytics = {
        overall: {
          totalSubmissions: 0,
          totalProblemsAttempted: 0,
          totalProblemsSolved: 0,
          acceptanceRate: 0.0,
          averageAttemptsPerSolvedProblem: 0.0,
          averageExecutionTimeMs: 0.0,
          averageMemoryUsedKb: 0.0,
        },
        difficulty: [
          { difficulty: 'EASY', attempted: 0, solved: 0, acceptanceRate: 0.0, totalProblems: 20 },
        ],
        categories: [],
        submissionOutcomes: [],
        activity: { submissionsToday: 0, problemsSolvedToday: 0 },
        streak: { currentStreak: 0, longestStreak: 0 },
        weeklyActivity: [],
      }

      analyticsService.getAnalytics.mockResolvedValue(zeroAnalytics)
      submissionService.getUserSubmissions.mockResolvedValue([])

      render(
        <AuthContext.Provider value={mockAuthContext}>
          <MemoryRouter>
            <DashboardPage />
          </MemoryRouter>
        </AuthContext.Provider>
      )

      await waitFor(() => {
        expect(screen.getByText(/Start solving problems to see your developer analytics/i)).toBeInTheDocument()
        expect(screen.getByTestId('dashboard-problems-solved')).toHaveTextContent('0')
        expect(screen.getByTestId('dashboard-total-submissions')).toHaveTextContent('0')
      })
    })

    it('renders error message when analytics API fails', async () => {
      analyticsService.getAnalytics.mockRejectedValue(new Error('Network error'))
      submissionService.getUserSubmissions.mockResolvedValue([])

      render(
        <AuthContext.Provider value={mockAuthContext}>
          <MemoryRouter>
            <DashboardPage />
          </MemoryRouter>
        </AuthContext.Provider>
      )

      await waitFor(() => {
        expect(screen.getByText(/Failed to load developer analytics/i)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument()
      })
    })
  })

  describe('ProgressPage (/progress)', () => {
    it('renders full developer analytics engine telemetry', async () => {
      analyticsService.getAnalytics.mockResolvedValue(mockAnalyticsData)

      render(
        <AuthContext.Provider value={mockAuthContext}>
          <MemoryRouter>
            <ProgressPage />
          </MemoryRouter>
        </AuthContext.Provider>
      )

      await waitFor(() => {
        expect(screen.getByTestId('progress-problems-solved')).toHaveTextContent('10')
        expect(screen.getByTestId('progress-total-submissions')).toHaveTextContent('30')
        expect(screen.getByTestId('progress-acceptance-rate')).toHaveTextContent('66.7%')
        expect(screen.getByTestId('progress-current-streak')).toHaveTextContent('5')
        expect(screen.getByText(/Longest streak: 8 days/i)).toBeInTheDocument()

        // Difficulty stats
        expect(screen.getByText('Easy')).toBeInTheDocument()
        expect(screen.getByText('Medium')).toBeInTheDocument()
        expect(screen.getByText('Hard')).toBeInTheDocument()

        // Submission outcomes & error patterns
        expect(screen.getByText('Submission Outcomes & Patterns')).toBeInTheDocument()
        expect(screen.getAllByText('Accepted').length).toBeGreaterThan(0)
        expect(screen.getAllByText('Wrong Answer').length).toBeGreaterThan(0)
        expect(screen.getAllByText('Compile Error').length).toBeGreaterThan(0)

        // Activity telemetry
        expect(screen.getByText('Activity Telemetry')).toBeInTheDocument()
      })
    })

    it('renders empty state banner for brand-new user with 0 submissions', async () => {
      const zeroAnalytics = {
        overall: {
          totalSubmissions: 0,
          totalProblemsAttempted: 0,
          totalProblemsSolved: 0,
          acceptanceRate: 0.0,
          averageAttemptsPerSolvedProblem: 0.0,
          averageExecutionTimeMs: 0.0,
          averageMemoryUsedKb: 0.0,
        },
        difficulty: [],
        categories: [],
        submissionOutcomes: [],
        activity: {},
        streak: { currentStreak: 0, longestStreak: 0 },
        weeklyActivity: [],
      }

      analyticsService.getAnalytics.mockResolvedValue(zeroAnalytics)

      render(
        <AuthContext.Provider value={mockAuthContext}>
          <MemoryRouter>
            <ProgressPage />
          </MemoryRouter>
        </AuthContext.Provider>
      )

      await waitFor(() => {
        expect(screen.getByText(/Start solving problems to see your developer analytics\./i)).toBeInTheDocument()
        expect(screen.getByText(/Browse Problem Catalog/i)).toBeInTheDocument()
      })
    })
  })
})
