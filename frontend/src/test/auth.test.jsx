import React from 'react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import DashboardPage from '../pages/DashboardPage'
import ProtectedRoute from '../components/ProtectedRoute'
import PublicRoute from '../components/PublicRoute'
import Navbar from '../components/Navbar'
import authService from '../services/authService'

// Mock the authService
vi.mock('../services/authService', () => ({
  default: {
    login: vi.fn(),
    register: vi.fn(),
    getCurrentUser: vi.fn(),
  },
}))

// Mock progressService for DashboardPage
vi.mock('../services/progressService', () => ({
  default: {
    getUserProgress: vi.fn().mockResolvedValue({
      totalSolved: 0,
      totalProblems: 5,
      acceptanceRate: 0.0,
      totalSubmissions: 0,
      acceptedSubmissions: 0,
      easySolved: 0,
      easyTotal: 4,
      mediumSolved: 0,
      mediumTotal: 1,
      hardSolved: 0,
      hardTotal: 0,
      categoryProgress: [],
      recentSubmissions: [],
      recentSolvedProblems: [],
      currentStreak: 0,
    }),
  },
}))

describe('Phase 9.1 — Frontend Authentication Test Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
  })

  // ============================================================================
  // 1. LOGIN TESTS
  // ============================================================================
  describe('Login Page', () => {
    it('renders email and password fields with submit button', () => {
      render(
        <MemoryRouter initialEntries={['/login']}>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </MemoryRouter>
      )

      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /create an account/i })).toBeInTheDocument()
    })

    it('displays client-side validation errors when submitting empty fields', async () => {
      render(
        <MemoryRouter initialEntries={['/login']}>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

      expect(await screen.findByText(/email is required/i)).toBeInTheDocument()
      expect(screen.getByText(/password is required/i)).toBeInTheDocument()
      expect(authService.login).not.toHaveBeenCalled()
    })

    it('displays validation error for invalid email format', async () => {
      render(
        <MemoryRouter initialEntries={['/login']}>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: 'not-an-email' },
      })
      fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: 'password123' },
      })
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

      expect(await screen.findByText(/please enter a valid email address/i)).toBeInTheDocument()
      expect(authService.login).not.toHaveBeenCalled()
    })

    it('handles successful login by storing token and navigating to dashboard', async () => {
      authService.login.mockResolvedValueOnce({ token: 'mock-jwt-token-123' })
      authService.getCurrentUser.mockResolvedValueOnce({
        id: 1,
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        createdAt: '2026-01-01T00:00:00',
      })

      render(
        <MemoryRouter initialEntries={['/login']}>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: 'ada@example.com' },
      })
      fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: 'securePass123' },
      })
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

      await waitFor(() => {
        expect(authService.login).toHaveBeenCalledWith({
          email: 'ada@example.com',
          password: 'securePass123',
        })
      })

      // Token stored in sessionStorage
      expect(sessionStorage.getItem('devmirror_token')).toBe('mock-jwt-token-123')

      // Navigated to Dashboard
      expect(await screen.findByText(/ada lovelace/i)).toBeInTheDocument()
      expect(screen.getByText(/problems solved/i)).toBeInTheDocument()
    })

    it('displays user-friendly error message on failed login', async () => {
      const error = new Error('Invalid email or password.')
      error.userMessage = 'Invalid email or password.'
      authService.login.mockRejectedValueOnce(error)

      render(
        <MemoryRouter initialEntries={['/login']}>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: 'wrong@example.com' },
      })
      fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: 'wrongPassword' },
      })
      fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

      expect(await screen.findByRole('alert')).toHaveTextContent(/invalid email or password/i)
      expect(sessionStorage.getItem('devmirror_token')).toBeNull()
    })
  })

  // ============================================================================
  // 2. REGISTER TESTS
  // ============================================================================
  describe('Register Page', () => {
    it('renders all registration fields', () => {
      render(
        <MemoryRouter initialEntries={['/register']}>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      )

      expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
    })

    it('validates required fields on submission', async () => {
      render(
        <MemoryRouter initialEntries={['/register']}>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.click(screen.getByRole('button', { name: /create account/i }))

      expect(await screen.findByText(/full name is required/i)).toBeInTheDocument()
      expect(screen.getByText(/email address is required/i)).toBeInTheDocument()
      expect(screen.getByText(/^password is required$/i)).toBeInTheDocument()
      expect(screen.getByText(/confirm password is required/i)).toBeInTheDocument()
      expect(authService.register).not.toHaveBeenCalled()
    })

    it('detects password mismatch', async () => {
      render(
        <MemoryRouter initialEntries={['/register']}>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Grace Hopper' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'grace@example.com' } })
      fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'password123' } })
      fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: 'different123' } })

      fireEvent.click(screen.getByRole('button', { name: /create account/i }))

      expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument()
      expect(authService.register).not.toHaveBeenCalled()
    })

    it('detects password shorter than 6 characters', async () => {
      render(
        <MemoryRouter initialEntries={['/register']}>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Grace Hopper' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'grace@example.com' } })
      fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: '12345' } })
      fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: '12345' } })

      fireEvent.click(screen.getByRole('button', { name: /create account/i }))

      expect(await screen.findByText(/password must be at least 6 characters/i)).toBeInTheDocument()
      expect(authService.register).not.toHaveBeenCalled()
    })

    it('navigates to login on successful registration', async () => {
      authService.register.mockResolvedValueOnce({ message: 'User registered successfully' })

      render(
        <MemoryRouter initialEntries={['/register']}>
          <AuthProvider>
            <Routes>
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Grace Hopper' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'grace@example.com' } })
      fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'securePass123' } })
      fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: 'securePass123' } })

      fireEvent.click(screen.getByRole('button', { name: /create account/i }))

      await waitFor(() => {
        expect(authService.register).toHaveBeenCalledWith({
          name: 'Grace Hopper',
          email: 'grace@example.com',
          password: 'securePass123',
        })
      })

      // Navigated to /login with success status
      expect(await screen.findByText(/registration successful/i)).toBeInTheDocument()
    })

    it('displays error on conflict (409)', async () => {
      const conflictError = new Error('An account with this email already exists.')
      conflictError.userMessage = 'An account with this email already exists.'
      authService.register.mockRejectedValueOnce(conflictError)

      render(
        <MemoryRouter initialEntries={['/register']}>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      )

      fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Existing User' } })
      fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'exists@example.com' } })
      fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: 'securePass123' } })
      fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: 'securePass123' } })

      fireEvent.click(screen.getByRole('button', { name: /create account/i }))

      expect(await screen.findByRole('alert')).toHaveTextContent(/already exists/i)
    })
  })

  // ============================================================================
  // 3. PROTECTED ROUTES & REDIRECTION
  // ============================================================================
  describe('Protected Routes', () => {
    it('redirects unauthenticated user from /dashboard to /login', async () => {
      render(
        <MemoryRouter initialEntries={['/dashboard']}>
          <AuthProvider>
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      // Should automatically redirect and show login form
      expect(await screen.findByRole('button', { name: /sign in/i })).toBeInTheDocument()
      expect(screen.queryByText(/problems solved/i)).not.toBeInTheDocument()
    })

    it('allows authenticated user to access /dashboard', async () => {
      sessionStorage.setItem('devmirror_token', 'valid-mock-token')
      authService.getCurrentUser.mockResolvedValueOnce({
        id: 42,
        name: 'Alan Turing',
        email: 'turing@example.com',
        createdAt: '2026-02-01T00:00:00',
      })

      render(
        <MemoryRouter initialEntries={['/dashboard']}>
          <AuthProvider>
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      expect(await screen.findByText(/alan turing/i)).toBeInTheDocument()
      expect(screen.getByText(/problems solved/i)).toBeInTheDocument()
      expect(screen.getByText(/submissions/i)).toBeInTheDocument()
      expect(screen.getByText(/beginner/i)).toBeInTheDocument()
    })

    it('redirects authenticated user from /login to /dashboard', async () => {
      sessionStorage.setItem('devmirror_token', 'valid-mock-token')
      authService.getCurrentUser.mockResolvedValueOnce({
        id: 42,
        name: 'Alan Turing',
        email: 'turing@example.com',
        createdAt: '2026-02-01T00:00:00',
      })

      render(
        <MemoryRouter initialEntries={['/login']}>
          <AuthProvider>
            <Routes>
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <LoginPage />
                  </PublicRoute>
                }
              />
              <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      expect(await screen.findByText(/alan turing/i)).toBeInTheDocument()
    })
  })

  // ============================================================================
  // 4. LOGOUT TESTS
  // ============================================================================
  describe('Logout Flow', () => {
    it('clears JWT token and user state, redirecting to /login', async () => {
      sessionStorage.setItem('devmirror_token', 'valid-mock-token')
      authService.getCurrentUser.mockResolvedValueOnce({
        id: 7,
        name: 'Katherine Johnson',
        email: 'kj@example.com',
        createdAt: '2026-03-01T00:00:00',
      })

      render(
        <MemoryRouter initialEntries={['/dashboard']}>
          <AuthProvider>
            <Navbar />
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      )

      // Confirm logged in
      expect(await screen.findByRole('heading', { name: /welcome/i })).toHaveTextContent('Katherine Johnson')
      expect(sessionStorage.getItem('devmirror_token')).toBe('valid-mock-token')

      // Click Logout
      const logoutBtn = screen.getByRole('button', { name: /logout/i })
      fireEvent.click(logoutBtn)

      // Storage cleared
      expect(sessionStorage.getItem('devmirror_token')).toBeNull()

      // Redirected to Login
      expect(await screen.findByRole('button', { name: /sign in/i })).toBeInTheDocument()
    })
  })
})
