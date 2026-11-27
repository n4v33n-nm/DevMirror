import React from 'react'

const LANGUAGE_DISPLAY_NAMES = {
  'JAVA': '☕ Java 17',
  'PYTHON': '🐍 Python 3',
  'CPP': '⚡ C++17',
  'C': '🔵 C',
  'JAVASCRIPT': '🟨 JavaScript',
  'Java': '☕ Java 17',
  'Python': '🐍 Python 3',
  'C++': '⚡ C++17',
  'JavaScript': '🟨 JavaScript',
}

/**
 * Renders a list of recent submissions for the problem.
 * @param {{
 *   submissions: Array<{
 *     id: number,
 *     status: string,
 *     language: string,
 *     executionTimeMs?: number,
 *     submittedAt: string,
 *     passedTests?: number,
 *     totalTests?: number
 *   }>,
 *   isLoading?: boolean
 * }} props
 */
export default function SubmissionHistory({ submissions = [], isLoading = false }) {
  if (isLoading) {
    return (
      <div style={{ padding: '16px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
        Loading submission history...
      </div>
    )
  }

  if (!submissions || submissions.length === 0) {
    return (
      <div
        style={{
          padding: '24px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.88rem',
          border: '1px dashed var(--border-subtle)',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        No submissions yet for this problem.
      </div>
    )
  }

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Just now'
    try {
      const date = new Date(dateString)
      const diffSecs = Math.floor((Date.now() - date.getTime()) / 1000)
      if (diffSecs < 60) return `${diffSecs}s ago`
      const diffMins = Math.floor(diffSecs / 60)
      if (diffMins < 60) return `${diffMins}m ago`
      const diffHours = Math.floor(diffMins / 60)
      if (diffHours < 24) return `${diffHours}h ago`
      return date.toLocaleDateString()
    } catch {
      return 'Recently'
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {submissions.map((sub) => {
        const isAccepted = sub.status === 'ACCEPTED'
        const color = isAccepted ? 'var(--accent-emerald)' : 'var(--accent-rose)'
        const bg = isAccepted ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)'
        const border = isAccepted ? 'rgba(16, 185, 129, 0.25)' : 'rgba(244, 63, 94, 0.25)'

        return (
          <div
            key={sub.id}
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(15, 21, 35, 0.5)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color,
                  backgroundColor: bg,
                  border: `1px solid ${border}`,
                }}
              >
                {sub.status}
              </span>
              <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                {LANGUAGE_DISPLAY_NAMES[sub.language] || sub.language}
              </span>
              {sub.passedTests != null && sub.totalTests != null && (
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  ({sub.passedTests}/{sub.totalTests} tests)
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {sub.executionTimeMs != null && (
                <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {sub.executionTimeMs} ms
                </span>
              )}
              <span style={{ color: 'var(--text-secondary)' }}>
                {formatTimeAgo(sub.submittedAt)}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
