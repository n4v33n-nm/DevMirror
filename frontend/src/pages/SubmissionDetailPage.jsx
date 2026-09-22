import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import submissionService from '../services/submissionService'

export default function SubmissionDetailPage() {
  const { id } = useParams()
  const [submission, setSubmission] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const fetchDetail = async () => {
      setIsLoading(true)
      setError('')
      try {
        const data = await submissionService.getSubmissionById(id)
        setSubmission(data)
      } catch (err) {
        if (err.status === 403) {
          setError('Access Denied: You do not have permission to inspect this submission.')
        } else if (err.status === 404) {
          setError('Submission Not Found: The requested submission record does not exist.')
        } else {
          setError(err.userMessage || 'Failed to retrieve submission details.')
        }
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchDetail()
    }
  }, [id])

  const handleCopyCode = () => {
    if (submission?.code) {
      navigator.clipboard.writeText(submission.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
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

  if (isLoading) {
    return (
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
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
          Loading submission #{id}...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (error || !submission) {
    return (
      <div className="container" style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div
          className="glass-panel"
          style={{
            maxWidth: '560px',
            margin: '0 auto',
            padding: '40px',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🔒</div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px' }}>
            Unable to Load Submission
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px', lineHeight: 1.6 }}>
            {error || 'The requested submission record could not be loaded.'}
          </p>
          <Link
            to="/submissions"
            style={{
              display: 'inline-flex',
              padding: '10px 22px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.92rem',
            }}
          >
            ← Return to Submissions
          </Link>
        </div>
      </div>
    )
  }

  const badge = getStatusBadge(submission.status)

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Back Navigation */}
      <div style={{ marginBottom: '20px' }}>
        <Link
          to="/submissions"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-secondary)',
            fontSize: '0.88rem',
            fontWeight: 500,
            transition: 'color var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--text-primary)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-secondary)'
          }}
        >
          <span>←</span>
          <span>Back to Submissions</span>
        </Link>
      </div>

      {/* Header Info Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '28px 32px',
          marginBottom: '28px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: badge.color,
                backgroundColor: badge.bg,
                border: `1px solid ${badge.border}`,
              }}
            >
              {badge.label}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Submission #{submission.id || submission.submissionId}
            </span>
          </div>

          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
            <Link
              to={`/problems/${submission.problemId}`}
              style={{
                color: 'var(--text-primary)',
                textDecoration: 'none',
                transition: 'color var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)'
              }}
            >
              {submission.problemTitle || `Problem #${submission.problemId}`}
            </Link>
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Submitted at {submission.submittedAt ? new Date(submission.submittedAt).toLocaleString() : '—'}
          </p>
        </div>

        <Link
          to={`/problems/${submission.problemId}`}
          style={{
            padding: '10px 22px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '0.92rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>Open Problem Workspace</span>
          <span>→</span>
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '28px',
        }}
      >
        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 600 }}>
            Language
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '6px', fontFamily: 'var(--font-mono)' }}>
            {submission.language || 'Java'}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 600 }}>
            Runtime
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '6px', color: 'var(--text-primary)' }}>
            {submission.executionTimeMs != null ? `${submission.executionTimeMs} ms` : '—'}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 600 }}>
            Memory Used
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '6px', color: 'var(--text-primary)' }}>
            {formatMemory(submission.memoryUsedKb)}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 600 }}>
            Test Cases Passed
          </span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '6px', color: 'var(--accent-primary)' }}>
            {submission.passedTests != null && submission.totalTests != null
              ? `${submission.passedTests} / ${submission.totalTests}`
              : '—'}
          </div>
        </div>
      </div>

      {/* Test Case Outcomes Section */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
          Test Results Breakdown
        </h2>

        {(!submission.testResults || submission.testResults.length === 0) ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No individual test diagnostics available for this verdict.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {submission.testResults.map((test, index) => {
              const isPassed = test.status === 'PASSED'
              const isHidden = test.hidden === true
              const title = isHidden ? 'Hidden Test Cases' : `Test Case ${index + 1}`

              return (
                <div
                  key={test.testCaseId || index}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(15, 21, 35, 0.6)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          color: isPassed ? '#34d399' : '#fb7185',
                        }}
                      >
                        {isPassed ? '✓' : '✗'} {title}
                      </span>

                      {isHidden && (
                        <span
                          style={{
                            fontSize: '0.72rem',
                            padding: '2px 8px',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                            border: '1px solid rgba(99, 102, 241, 0.25)',
                            color: '#a5b4fc',
                            fontWeight: 600,
                          }}
                        >
                          Protected Sandbox
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {test.executionTimeMs != null && (
                        <span>{test.executionTimeMs} ms</span>
                      )}
                      {test.memoryUsedKb != null && (
                        <span>{formatMemory(test.memoryUsedKb)}</span>
                      )}
                    </div>
                  </div>

                  {/* Non-hidden test error diagnostic (if failed) */}
                  {!isHidden && test.errorMessage && (
                    <pre
                      style={{
                        padding: '10px 12px',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(244, 63, 94, 0.08)',
                        border: '1px solid rgba(244, 63, 94, 0.2)',
                        color: '#fb7185',
                        fontSize: '0.82rem',
                        fontFamily: 'var(--font-mono)',
                        whiteSpace: 'pre-wrap',
                        margin: 0,
                      }}
                    >
                      {test.errorMessage}
                    </pre>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Submitted Source Code Section */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              Submitted Code
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Read-only historical snapshot. Submissions cannot be edited.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all var(--transition-fast)',
            }}
          >
            <span>{copied ? '✓ Copied!' : '📋 Copy Code'}</span>
          </button>
        </div>

        <pre
          style={{
            margin: 0,
            padding: '20px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: '#121620',
            border: '1px solid var(--border-subtle)',
            color: '#e2e8f0',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.88rem',
            lineHeight: 1.6,
            overflowX: 'auto',
            whiteSpace: 'pre',
          }}
        >
          <code>{submission.code || '// Source code unavailable'}</code>
        </pre>
      </div>
    </div>
  )
}
