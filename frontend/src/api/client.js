import axios from 'axios'

/**
 * Pre-configured Axios HTTP client instance for DevMirror.
 * Uses relative baseURL '/api/v1' to leverage Vite's local dev proxy,
 * and supports custom VITE_API_BASE_URL for staging/production builds.
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Request Interceptor: can be extended for auth headers, request tracing, etc.
apiClient.interceptors.request.use(
  (config) => {
    // Reserved for future authorization tokens or request IDs
    return config
  },
  (error) => Promise.reject(error)
)

// Response Interceptor: centralized handling for standard error contracts
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log normalized error for debugging
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      'An unexpected network or server error occurred.'
    console.error(`[API Error] ${error.config?.url}:`, errorMessage)
    return Promise.reject(error)
  }
)

export default apiClient
