import React from 'react'

/**
 * Renders detailed test case evaluation outcomes.
 * Strictly guarantees that hidden test case expected outputs are never exposed.
 *
 * @param {{
 *   testResults: Array<{
 *     testCaseId: number,
 *     status: string,
 *     actualOutput: string|null,
 *     executionTimeMs: number|null,
 *     memoryUsedKb: number|null,
 *     errorMessage: string|null,
 *     hidden: boolean
 *   }>,
 *   sampleTestCases?: Array<{
 *     id: number,
 *     input: string,
 *     expectedOutput: string,
 *     hidden: boolean
 *   }>
 * }} props
 */
export default function TestResultList({ testResults = [], sampleTestCases = [] }) {
  if (!testResults || testResults.length === 0) {
    return null
  }

  // Create lookup for public sample test inputs/expected outputs by testCaseId
  const sampleMap = new Map()
  sampleTestCases.forEach((sample) => {
    if (sample && sample.id && !sample.hidden) {
      sampleMap.set(sample.id, sample)
    }
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {testResults.map((result, index) => {
        const isPassed = result.status === 'PASSED'
        const isHidden = Boolean(result.hidden)
        const sampleData = sampleMap.get(result.testCaseId)

        let statusColor = 'var(--accent-emerald)'
        let statusBg = 'rgba(16, 185, 129, 0.12)'
        let statusBorder = 'rgba(16, 185, 129, 0.3)'
        let statusIcon = '✓'

        if (result.status === 'FAILED') {
          statusColor = 'var(--accent-rose)'
          statusBg = 'rgba(244, 63, 94, 0.12)'
          statusBorder = 'rgba(244, 63, 94, 0.3)'
          statusIcon = '✗'
        } else if (result.status === 'TIMEOUT') {
          statusColor = 'var(--accent-amber)'
          statusBg = 'rgba(245, 158, 11, 0.12)'
          statusBorder = 'rgba(245, 158, 11, 0.3)'
          statusIcon = '⏱'
        } else if (result.status === 'ERROR') {
          statusColor = 'var(--accent-rose)'
          statusBg = 'rgba(244, 63, 94, 0.12)'
          statusBorder = 'rgba(244, 63, 94, 0.3)'
          statusIcon = '⚠️'
        }

        return (
          <div
            key={result.testCaseId || index}
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(15, 21, 35, 0.6)',
              border: `1px solid ${isPassed ? 'var(--border-subtle)' : statusBorder}`,
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: isHidden ? '0' : '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: statusBg,
                    color: statusColor,
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                  }}
                >
                  {statusIcon}
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {isHidden ? `Test Case ${index + 1} (Hidden)` : `Test Case ${index + 1}`}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {result.executionTimeMs != null && (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {result.executionTimeMs} ms
                  </span>
                )}
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: statusColor,
                    backgroundColor: statusBg,
                    border: `1px solid ${statusBorder}`,
                  }}
                >
                  {result.status}
                </span>
              </div>
            </div>

            {/* Error Message if present */}
            {result.errorMessage && (
              <div
                style={{
                  marginTop: '8px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.25)',
                  color: '#fb7185',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {result.errorMessage}
              </div>
            )}

            {/* Public Test Case Input/Output Inspection */}
            {!isHidden && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                  marginTop: '8px',
                  fontSize: '0.85rem',
                }}
              >
                {sampleData?.input != null && (
                  <div>
                    <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '0.78rem' }}>
                      Input:
                    </span>
                    <pre
                      style={{
                        padding: '8px 10px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'rgba(10, 13, 20, 0.8)',
                        border: '1px solid var(--border-subtle)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        color: 'var(--text-primary)',
                        overflowX: 'auto',
                      }}
                    >
                      {sampleData.input || '<empty>'}
                    </pre>
                  </div>
                )}

                {sampleData?.expectedOutput != null && (
                  <div>
                    <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '0.78rem' }}>
                      Expected Output:
                    </span>
                    <pre
                      style={{
                        padding: '8px 10px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'rgba(10, 13, 20, 0.8)',
                        border: '1px solid var(--border-subtle)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        color: 'var(--accent-emerald)',
                        overflowX: 'auto',
                      }}
                    >
                      {sampleData.expectedOutput || '<empty>'}
                    </pre>
                  </div>
                )}

                <div>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '0.78rem' }}>
                    Your Output:
                  </span>
                  <pre
                    style={{
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'rgba(10, 13, 20, 0.8)',
                      border: '1px solid var(--border-subtle)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      color: isPassed ? 'var(--accent-emerald)' : 'var(--accent-rose)',
                      overflowX: 'auto',
                    }}
                  >
                    {result.actualOutput != null ? result.actualOutput : '<empty>'}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
