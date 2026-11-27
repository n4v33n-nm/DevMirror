import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import submissionService from '../services/submissionService'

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

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchSubmissions = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await submissionService.getUserSubmissions()
      setSubmissions(data || [])
    } catch (err) {
      setError(err.userMessage || 'Failed to load submission history. Please verify backend connectivity.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchSubmissions()
  }, [])

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Just now'
    try {
      const date = new Date(dateString)
      const diffSecs = Math.floor((Date.now() - date.getTime()) / 1000)
      if (diffSecs < 60) return `${Math.max(1, diffSecs)}s ago`
      const diffMins = Math.floor(diffSecs / 60)
      if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`
      const diffHours = Math.floor(diffMins / 60)
      if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`
      const diffDays = Math.floor(diffHours / 24)
      return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`
    } catch {
      return 'Recently'
    }
  }

  const formatMemory = (kb) => {
    if (kb == null || kb === 0) return '—'
    const mb = Math.round(kb / 1024)
    return mb > 0 ? `${mb} MB` : `${kb} KB`
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return {
          label: '✓ Accepted',
          color: '#34d399',
          bg: 'rgba(16, 185, 129, 0.12)',
          border: 'rgba(16, 185, 129, 0.3)',
        }
      case 'WRONG_ANSWER':
        return {
          label: '✗ Wrong Answer',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.12)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
      case 'COMPILE_ERROR':
        return {
          label: '⚠️ Compile Error',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.12)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'TIME_LIMIT_EXCEEDED':
        return {
          label: '⏱ Time Limit Exceeded',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.12)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'RUNTIME_ERROR':
        return {
          label: '💥 Runtime Error',
          color: '#f87171',
          bg: 'rgba(239, 68, 68, 0.12)',
          border: 'rgba(239, 68, 68, 0.3)',
        }
      case 'ERROR':
      default:
        return {
          label: '⚠️ Error',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.12)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
    }
  }

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: '2.2rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '8px',
          }}
        >
          Submission <span className="gradient-text">History</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Inspect your verified code submissions, execution metrics, and sandbox test verdicts.
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 0',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              border: '3px solid rgba(99, 102, 241, 0.2)',
              borderTopColor: 'var(--accent-primary)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }}
          />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Loading submission records...
          </p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Error Alert */}
      {!isLoading && error && (
        <div
          role="alert"
          style={{
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            color: '#fb7185',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          <p style={{ fontWeight: 600, marginBottom: '12px' }}>{error}</p>
          <button
            type="button"
            onClick={fetchSubmissions}
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Retry Loading
          </button>
        </div>
      )}

      {/* Content */}
      {!isLoading && !error && (
        <>
          {submissions.length === 0 ? (
            <div
              className="glass-panel"
              style={{
                padding: '48px',
                textAlign: 'center',
                maxWidth: '650px',
                margin: '0 auto',
              }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>📜</div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>
                No Submissions Yet
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
                You haven't submitted any code solutions yet. Solve problems in the catalog and your permanent submission records will appear here.
              </p>
              <Link
                to="/problems"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 22px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.92rem',
                }}
              >
                <span>Browse Problems</span>
                <span>→</span>
              </Link>
            </div>
          ) : (
            <div className="glass-panel" style={{ overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    textAlign: 'left',
                    fontSize: '0.9rem',
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        borderBottom: '1px solid var(--border-subtle)',
                        backgroundColor: 'rgba(15, 21, 35, 0.7)',
                        color: 'var(--text-secondary)',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      <th style={{ padding: '14px 20px' }}>Problem</th>
                      <th style={{ padding: '14px 20px' }}>Status</th>
                      <th style={{ padding: '14px 20px' }}>Language</th>
                      <th style={{ padding: '14px 20px' }}>Runtime</th>
                      <th style={{ padding: '14px 20px' }}>Memory</th>
                      <th style={{ padding: '14px 20px' }}>Submitted</th>
                      <th style={{ padding: '14px 20px', textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.map((sub) => {
                      const badge = getStatusBadge(sub.status)
                      const subId = sub.id || sub.submissionId
                      return (
                        <tr
                          key={subId}
                          style={{
                            borderBottom: '1px solid var(--border-subtle)',
                            transition: 'background-color var(--transition-fast)',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent'
                          }}
                        >
                          <td style={{ padding: '16px 20px', fontWeight: 600 }}>
                            <Link
                              to={`/problems/${sub.problemId}`}
                              style={{
                                color: 'var(--text-primary)',
                                transition: 'color var(--transition-fast)',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.color = 'var(--accent-primary)'
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.color = 'var(--text-primary)'
                              }}
                            >
                              {sub.problemTitle || `Problem #${sub.problemId}`}
                            </Link>
                          </td>

                          <td style={{ padding: '16px 20px' }}>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '4px 10px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                color: badge.color,
                                backgroundColor: badge.bg,
                                border: `1px solid ${badge.border}`,
                              }}
                            >
                              {badge.label}
                            </span>
                          </td>

                          <td style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                            {LANGUAGE_DISPLAY_NAMES[sub.language] || sub.language || 'Java'}
                          </td>

                          <td style={{ padding: '16px 20px', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                            {sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : '—'}
                          </td>

                          <td style={{ padding: '16px 20px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                            {formatMemory(sub.memoryUsedKb)}
                          </td>

                          <td style={{ padding: '16px 20px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            {formatTimeAgo(sub.submittedAt)}
                          </td>

                          <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                            <Link
                              to={`/submissions/${subId}`}
                              style={{
                                padding: '6px 14px',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                border: '1px solid var(--border-subtle)',
                                color: 'var(--text-primary)',
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                transition: 'all var(--transition-fast)',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'var(--accent-primary)'
                                e.currentTarget.style.color = 'var(--accent-primary)'
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'var(--border-subtle)'
                                e.currentTarget.style.color = 'var(--text-primary)'
                              }}
                            >
                              Inspect Details →
                            </Link>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
