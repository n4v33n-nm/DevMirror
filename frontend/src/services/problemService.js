import api from './api'

/**
 * Problem Service connecting to Spring Boot problem endpoints:
 * - GET /api/problems (with optional difficulty and category filters)
 * - GET /api/problems/:id (single problem details)
 * - GET /api/problems/:id/testcases (public sample test cases only)
 */
export const problemService = {
  /**
   * Retrieves list of all coding problems with optional filtering.
   * @param {Object} [filters] - { difficulty, category }
   * @returns {Promise<Array<Object>>}
   */
  async getProblems(filters = {}) {
    const params = {}
    if (filters.difficulty && filters.difficulty !== 'ALL') {
      params.difficulty = filters.difficulty
    }
    if (filters.category && filters.category !== 'ALL') {
      params.category = filters.category
    }
    const response = await api.get('/problems', { params })
    return response.data
  },

  /**
   * Retrieves single problem details by its numeric ID.
   * @param {number|string} id - Problem ID
   * @returns {Promise<Object>}
   */
  async getProblemById(id) {
    const response = await api.get(`/problems/${id}`)
    return response.data
  },

  /**
   * Retrieves public sample test cases for a problem.
   * Hidden test cases are strictly excluded by the backend.
   * @param {number|string} id - Problem ID
   * @returns {Promise<Array<Object>>}
   */
  async getProblemTestCases(id) {
    const response = await api.get(`/problems/${id}/testcases`)
    return response.data
  },
}

export default problemService
