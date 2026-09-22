import api from './api'

/**
 * Progress Service connecting to Spring Boot progress endpoints:
 * - GET /api/progress (retrieves real problem solving statistics, acceptance rate, and category breakdowns)
 */
export const progressService = {
  /**
   * Retrieves aggregate problem-solving metrics and category progress for the authenticated user.
   * @returns {Promise<Object>}
   */
  async getUserProgress() {
    const response = await api.get('/progress')
    return response.data
  },
}

export default progressService
