import axios from 'axios'

/**
 * Centralized Axios client for DevMirror API.
 * Uses VITE_API_BASE_URL (defaults to '/api' for Vite dev proxy).
 * Automatically injects JWT Bearer token from sessionStorage.
 * Normalizes error responses into clean, user-friendly messages.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Request Interceptor: Attach JWT Bearer token if present
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('devmirror_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response Interceptor: Centralized error normalization
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let userMessage = 'An unexpected error occurred. Please try again.'

    if (error.response) {
      const { status, data } = error.response

      if (status === 401) {
        userMessage = data?.message || 'Invalid email or password.'
      } else if (status === 409) {
        userMessage = data?.message || 'An account with this email already exists.'
      } else if (status === 400) {
        if (data?.validationErrors && Array.isArray(data.validationErrors) && data.validationErrors.length > 0) {
          userMessage = data.validationErrors.join('. ')
        } else if (data?.message) {
          userMessage = data.message
        } else {
          userMessage = 'Validation failed. Please verify the submitted information.'
        }
      } else if (status === 403) {
        userMessage = 'Access denied. You do not have permission to view this resource.'
      } else if (status === 404) {
        userMessage = data?.message || 'Requested resource was not found.'
      } else if (status >= 500) {
        userMessage = 'An unexpected server error occurred. Please try again later.'
      } else {
        userMessage = data?.message || `Request failed with status code ${status}.`
      }
    } else if (error.request) {
      userMessage = 'Network error: Unable to reach DevMirror server. Please check your connection or backend status.'
    } else {
      userMessage = error.message || userMessage
    }

    error.userMessage = userMessage
    return Promise.reject(error)
  }
)

export default api
