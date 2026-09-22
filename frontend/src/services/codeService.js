import api from './api'

/**
 * Code Execution Service for transient Run Code operations.
 * Connects to:
 * - POST /api/code/run (compiles and runs code against custom/sample input without creating a Submission entity)
 */
export const codeService = {
  /**
   * Executes source code with custom or sample test input.
   * @param {Object} payload - { problemId, language, sourceCode, input }
   * @returns {Promise<Object>} CodeRunResponse: { status, output, compilerOutput, errorMessage, executionTimeMs, memoryUsedKb }
   */
  async runCode({ problemId, language = 'Java', sourceCode, input = '' }) {
    const response = await api.post(
      '/code/run',
      {
        problemId: Number(problemId),
        language,
        sourceCode,
        input,
      },
      {
        timeout: 20000, // 20s timeout for Docker execution
      }
    )
    return response.data
  },
}

export default codeService
