import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import authService from '../services/authService'

const TOKEN_KEY = 'devmirror_token'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize and validate token on application load
  useEffect(() => {
    let isMounted = true

    async function initializeAuth() {
      const storedToken = sessionStorage.getItem(TOKEN_KEY)
      if (!storedToken) {
        if (isMounted) {
          setIsLoading(false)
        }
        return
      }

      try {
        const currentUser = await authService.getCurrentUser()
        if (isMounted) {
          setUser(currentUser)
          setToken(storedToken)
        }
      } catch (err) {
        console.warn('Session expired or invalid token:', err?.userMessage || err.message)
        sessionStorage.removeItem(TOKEN_KEY)
        if (isMounted) {
          setToken(null)
          setUser(null)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    initializeAuth()

    return () => {
      isMounted = false
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await authService.login({ email, password })
    const authToken = data.token

    if (!authToken) {
      throw new Error('No authentication token returned by the server.')
    }

    sessionStorage.setItem(TOKEN_KEY, authToken)
    setToken(authToken)

    // Fetch user profile after token is stored
    const profile = await authService.getCurrentUser()
    setUser(profile)
    return profile
  }, [])

  const register = useCallback(async (name, email, password) => {
    const data = await authService.register({ name, email, password })
    return data
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isLoading,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
