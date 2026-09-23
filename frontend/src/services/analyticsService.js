import api from './api'

/**
 * Analytics Service connecting to Spring Boot Developer Analytics Engine:
 * - GET /api/analytics (retrieves real, database-backed developer analytics including overall,
 *   difficulty, category, submission outcome patterns, activity windows, streaks, and weekly timeline)
 */
export const analyticsService = {
  /**
   * Retrieves comprehensive developer analytics for the authenticated user.
   * @returns {Promise<Object>}
   */
  async getAnalytics() {
    const response = await api.get('/analytics')
    return response.data
  },
}

export default analyticsService
