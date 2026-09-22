import React, { useState, useEffect } from 'react'
import progressService from '../services/progressService'

export default function ProgressPage() {
  const [progress, setProgress] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchProgress = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await progressService.getUserProgress()
      setProgress(data)
    } catch (err) {
      setError(err.userMessage || 'Failed to retrieve progress statistics. Please verify backend connectivity.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProgress()
  }, [])

  const formatCategoryName = (cat) => {
    if (!cat) return ''
    const names = {
      ARRAY: 'Arrays',
      STRING: 'Strings',
      LINKED_LIST: 'Linked Lists',
      STACK: 'Stacks',
      QUEUE: 'Queues',
      HASHING: 'Hash Tables',
      TREE: 'Trees',
      GRAPH: 'Graphs',
      DP: 'Dynamic Programming',
      GREEDY: 'Greedy',
      SORTING: 'Sorting',
      SEARCHING: 'Searching',
    }
    return names[cat] || cat.charAt(0) + cat.slice(1).toLowerCase().replace('_', ' ')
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
          Calculating problem solving analytics...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (error || !progress) {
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
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>⚠️</div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px' }}>
            Progress Unavailable
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
            {error || 'Unable to retrieve your progress statistics at this time.'}
          </p>
          <button
            type="button"
            onClick={fetchProgress}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.92rem',
              cursor: 'pointer',
            }}
          >
            Retry Analytics
          </button>
        </div>
      </div>
    )
  }

  const easyPercent = progress.easyTotal > 0
    ? Math.round((progress.easySolved / progress.easyTotal) * 100)
    : 0
  const mediumPercent = progress.mediumTotal > 0
    ? Math.round((progress.mediumSolved / progress.mediumTotal) * 100)
    : 0
  const hardPercent = progress.hardTotal > 0
    ? Math.round((progress.hardSolved / progress.hardTotal) * 100)
    : 0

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
          Your <span className="gradient-text">Progress</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Live database analytics tracking solved challenges, algorithmic domain mastery, and acceptance telemetry.
        </p>
      </div>

      {/* Top High-Level Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '32px',
        }}
      >
        {/* Problems Solved */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Problems Solved
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {progress.totalSolved}
            <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: 500, marginLeft: '6px' }}>
              / {progress.totalProblems}
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Verified platform solutions
          </p>
        </div>

        {/* Acceptance Rate */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Acceptance Rate
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-emerald)', lineHeight: 1 }}>
            {progress.acceptanceRate}%
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            {progress.acceptedSubmissions} of {progress.totalSubmissions} submissions accepted
          </p>
        </div>

        {/* Total Submissions */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Total Submissions
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {progress.totalSubmissions}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Permanent test evaluations
          </p>
        </div>

        {/* Active Streak */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Current Streak
          </div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-amber)', lineHeight: 1 }}>
            {progress.currentStreak}
            <span style={{ fontSize: '1.1rem', fontWeight: 500, marginLeft: '6px' }}>
              {progress.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Consecutive active practice days
          </p>
        </div>
      </div>

      {/* Difficulty Breakdown */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px' }}>
          Difficulty Breakdown
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Easy */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-emerald)' }}>
                Easy
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <strong>{progress.easySolved}</strong> / {progress.easyTotal} ({easyPercent}%)
              </span>
            </div>
            <div
              style={{
                height: '10px',
                borderRadius: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${easyPercent}%`,
                  height: '100%',
                  backgroundColor: 'var(--accent-emerald)',
                  borderRadius: '5px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>

          {/* Medium */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-amber)' }}>
                Medium
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <strong>{progress.mediumSolved}</strong> / {progress.mediumTotal} ({mediumPercent}%)
              </span>
            </div>
            <div
              style={{
                height: '10px',
                borderRadius: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${mediumPercent}%`,
                  height: '100%',
                  backgroundColor: 'var(--accent-amber)',
                  borderRadius: '5px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>

          {/* Hard */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-rose)' }}>
                Hard
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <strong>{progress.hardSolved}</strong> / {progress.hardTotal} ({hardPercent}%)
              </span>
            </div>
            <div
              style={{
                height: '10px',
                borderRadius: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${hardPercent}%`,
                  height: '100%',
                  backgroundColor: 'var(--accent-rose)',
                  borderRadius: '5px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Progress */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px' }}>
          Category Progress
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '18px',
          }}
        >
          {progress.categoryProgress && progress.categoryProgress.map((cat) => {
            const hasProblems = cat.total > 0
            const percentage = cat.percentage || 0
            return (
              <div
                key={cat.category}
                style={{
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(15, 21, 35, 0.6)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                    {formatCategoryName(cat.category)}
                  </span>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontFamily: 'var(--font-mono)',
                      color: hasProblems ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontWeight: 700,
                    }}
                  >
                    {hasProblems ? `${percentage}%` : '0%'}
                  </span>
                </div>

                <div
                  style={{
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                      borderRadius: '4px',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span>{cat.solved} solved</span>
                  <span>{cat.total} total</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Solved Challenges */}
      {progress.recentSolvedProblems && progress.recentSolvedProblems.length > 0 && (
        <div className="glass-panel" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
            Recently Solved Challenges
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {progress.recentSolvedProblems.map((title, idx) => (
              <span
                key={idx}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#34d399',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                <span>✓</span>
                <span>{title}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
