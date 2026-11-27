import api from './api'

/**
 * Code Execution Service for transient Run Code operations.
 * Connects to:
 * - POST /api/code/run (compiles and runs code against custom/sample input without creating a Submission entity)
 */
export const codeService = {
  /**
   * Executes source code with custom or sample test input.
   * @param {Object} payload - { problemId, language, sourceCode, input, testCaseId, expectedOutput }
   * @returns {Promise<Object>} CodeRunResponse: { status, executionStatus, verdict, actualOutput, expectedOutput, output, compilerOutput, errorMessage, executionTimeMs, memoryUsedKb }
   */
  async runCode({ problemId, language = 'Java', sourceCode, input = '', testCaseId = null, expectedOutput = null }) {
    const response = await api.post(
      '/code/run',
      {
        problemId: Number(problemId),
        language,
        sourceCode,
        input,
        testCaseId,
        expectedOutput,
      },
      {
        timeout: 20000, // 20s timeout for Docker execution
      }
    )
    const data = response.data
    return {
      ...data,
      status: data?.status,
      executionStatus: data?.executionStatus,
      verdict: data?.verdict ?? data?.status,
      actualOutput: data?.actualOutput ?? data?.output ?? data?.stdout ?? null,
      expectedOutput: data?.expectedOutput ?? null,
      output: data?.actualOutput ?? data?.output ?? data?.stdout ?? null,
      stdout: data?.actualOutput ?? data?.output ?? data?.stdout ?? null,
      compilerOutput: data?.compilerOutput ?? data?.compilerDiagnostics ?? null,
      compilerDiagnostics: data?.compilerDiagnostics ?? data?.compilerOutput ?? null,
      errorMessage: data?.errorMessage ?? data?.runtimeDiagnostics ?? null,
      runtimeDiagnostics: data?.errorMessage ?? data?.runtimeDiagnostics ?? null,
      executionTimeMs: data?.executionTimeMs,
      memoryUsedKb: data?.memoryUsedKb,
    }
  },
}

export default codeService
