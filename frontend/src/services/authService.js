import api from './api'

/**
 * Authentication Service connecting to Spring Boot endpoints:
 * - POST /api/auth/register
 * - POST /api/auth/login
 * - GET  /api/users/me
 */
export const authService = {
  /**
   * Registers a new user account.
   * @param {Object} credentials - { name, email, password }
   * @returns {Promise<Object>} Backend response { message: string }
   */
  async register({ name, email, password }) {
    const response = await api.post('/auth/register', { name, email, password })
    return response.data
  },

  /**
   * Authenticates user credentials and retrieves JWT token.
   * @param {Object} credentials - { email, password }
   * @returns {Promise<{ token: string }>}
   */
  async login({ email, password }) {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  /**
   * Retrieves profile information of the currently authenticated user.
   * Sends Authorization: Bearer <JWT> via api interceptor.
   * @returns {Promise<{ id: number, name: string, email: string, createdAt: string }>}
   */
  async getCurrentUser() {
    const response = await api.get('/users/me')
    return response.data
  },
}

export default authService
