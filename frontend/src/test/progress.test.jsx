import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProgressPage from '../pages/ProgressPage'
import progressService from '../services/progressService'

vi.mock('../services/progressService', () => ({
  default: {
    getUserProgress: vi.fn(),
  },
}))

describe('Phase 9.3 — Progress Dashboard Test Suite (/progress)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders loading state initially', () => {
    progressService.getUserProgress.mockReturnValue(new Promise(() => {}))
    render(
      <MemoryRouter>
        <ProgressPage />
      </MemoryRouter>
    )

    expect(screen.getByText(/Calculating problem solving analytics.../i)).toBeInTheDocument()
  })

  it('renders real database metrics and category breakdowns', async () => {
    const mockProgress = {
      totalSolved: 27,
      totalProblems: 100,
      acceptanceRate: 78.0,
      totalSubmissions: 45,
      acceptedSubmissions: 35,
      easySolved: 18,
      easyTotal: 50,
      mediumSolved: 7,
      mediumTotal: 30,
      hardSolved: 2,
      hardTotal: 20,
      currentStreak: 4,
      categoryProgress: [
        { category: 'ARRAY', solved: 17, total: 20, percentage: 85.0 },
        { category: 'STRING', solved: 13, total: 20, percentage: 65.0 },
        { category: 'LINKED_LIST', solved: 5, total: 10, percentage: 50.0 },
        { category: 'STACK', solved: 7, total: 20, percentage: 35.0 },
        { category: 'QUEUE', solved: 2, total: 8, percentage: 25.0 },
        { category: 'TREE', solved: 1, total: 10, percentage: 10.0 },
        { category: 'GRAPH', solved: 0, total: 12, percentage: 0.0 },
      ],
      recentSolvedProblems: ['Two Sum', 'Valid Parentheses'],
    }

    progressService.getUserProgress.mockResolvedValue(mockProgress)

    render(
      <MemoryRouter>
        <ProgressPage />
      </MemoryRouter>
    )

    await waitFor(() => {
      // Solved
      expect(screen.getByText('27')).toBeInTheDocument()
      expect(screen.getByText('/ 100')).toBeInTheDocument()
      // Acceptance Rate
      expect(screen.getByText('78%')).toBeInTheDocument()
      // Total Submissions
      expect(screen.getByText('45')).toBeInTheDocument()
      // Streak
      expect(screen.getByText('4')).toBeInTheDocument()
      expect(screen.getByText('days')).toBeInTheDocument()

      // Difficulty breakdown
      expect(screen.getByText('18')).toBeInTheDocument()
      expect(screen.getByText('7')).toBeInTheDocument()
      expect(screen.getByText('2')).toBeInTheDocument()

      // Categories
      expect(screen.getByText('Arrays')).toBeInTheDocument()
      expect(screen.getByText('85%')).toBeInTheDocument()
      expect(screen.getByText('Strings')).toBeInTheDocument()
      expect(screen.getByText('65%')).toBeInTheDocument()
      expect(screen.getByText('Linked Lists')).toBeInTheDocument()
      expect(screen.getByText('50%')).toBeInTheDocument()
      expect(screen.getByText('Stacks')).toBeInTheDocument()
      expect(screen.getByText('35%')).toBeInTheDocument()
      expect(screen.getByText('Graphs')).toBeInTheDocument()
      expect(screen.getByText('0%')).toBeInTheDocument()

      // Recent solved
      expect(screen.getByText('Two Sum')).toBeInTheDocument()
      expect(screen.getByText('Valid Parentheses')).toBeInTheDocument()
    })
  })

  it('renders error state with retry button on failure', async () => {
    progressService.getUserProgress.mockRejectedValue(new Error('Failed to load'))
    render(
      <MemoryRouter>
        <ProgressPage />
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByText(/Progress Unavailable/i)).toBeInTheDocument()
      expect(screen.getByText(/Retry Analytics/i)).toBeInTheDocument()
    })
  })
})
