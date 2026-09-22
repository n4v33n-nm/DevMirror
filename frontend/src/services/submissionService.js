import api from './api'

/**
 * Submission Service connecting to Spring Boot submission endpoints:
 * - POST /api/submissions (evaluates code in Docker sandbox and returns results)
 * - GET  /api/submissions (retrieves current authenticated user's submissions)
 * - GET  /api/submissions/:id (retrieves specific submission details)
 */
export const submissionService = {
  /**
   * Submits a Java solution for automated Docker evaluation.
   * @param {Object} payload - { problemId, language, sourceCode }
   * @returns {Promise<Object>} Evaluated SubmissionResponse
   */
  async createSubmission({ problemId, language = 'Java', sourceCode }) {
    const response = await api.post('/submissions', {
      problemId: Number(problemId),
      language,
      sourceCode,
    })
    return response.data
  },

  /**
   * Retrieves all historical submissions for the current authenticated user.
   * @returns {Promise<Array<Object>>}
   */
  async getUserSubmissions() {
    const response = await api.get('/submissions')
    return response.data
  },

  /**
   * Retrieves detailed submission record by ID.
   * @param {number|string} id - Submission ID
   * @returns {Promise<Object>}
   */
  async getSubmissionById(id) {
    const response = await api.get(`/submissions/${id}`)
    return response.data
  },
}

export default submissionService
