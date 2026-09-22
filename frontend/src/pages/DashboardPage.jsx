import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import progressService from '../services/progressService'

export default function DashboardPage() {
  const { user } = useAuth()
  const displayName = user?.name || 'Developer'

  const [progress, setProgress] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true)
      setError('')
      try {
        const data = await progressService.getUserProgress()
        setProgress(data)
      } catch (err) {
        setError(err.userMessage || 'Failed to load progress metrics.')
      } finally {
        setIsLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'Just now'
    try {
      const date = new Date(dateString)
      const diffSecs = Math.floor((Date.now() - date.getTime()) / 1000)
      if (diffSecs < 60) return `${Math.max(1, diffSecs)}s ago`
      const diffMins = Math.floor(diffSecs / 60)
      if (diffMins < 60) return `${diffMins}m ago`
      const diffHours = Math.floor(diffMins / 60)
      if (diffHours < 24) return `${diffHours}h ago`
      return date.toLocaleDateString()
    } catch {
      return 'Recently'
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return { label: '✓ Accepted', color: '#34d399', bg: 'rgba(16, 185, 129, 0.12)' }
      case 'WRONG_ANSWER':
        return { label: '✗ Wrong Answer', color: '#fb7185', bg: 'rgba(244, 63, 94, 0.12)' }
      case 'COMPILE_ERROR':
        return { label: '⚠️ Compile Error', color: '#fbbf24', bg: 'rgba(245, 158, 11, 0.12)' }
      case 'TIME_LIMIT_EXCEEDED':
        return { label: '⏱ Timeout', color: '#fbbf24', bg: 'rgba(245, 158, 11, 0.12)' }
      case 'RUNTIME_ERROR':
      default:
        return { label: '💥 Runtime Error', color: '#f87171', bg: 'rgba(239, 68, 68, 0.12)' }
    }
  }

  const getSkillLevel = (solvedCount) => {
    if (!solvedCount || solvedCount < 5) return 'Beginner'
    if (solvedCount < 15) return 'Intermediate'
    return 'Advanced'
  }

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Welcome Banner */}
      <div
        className="glass-panel"
        style={{
          padding: '36px',
          marginBottom: '32px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              color: '#a5b4fc',
              fontSize: '0.82rem',
              fontWeight: 600,
              marginBottom: '12px',
            }}
          >
            <span>✨</span>
            <span>Developer Workspace Active</span>
            {isLoading && (
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '8px' }}>
                (Syncing metrics...)
              </span>
            )}
          </div>

          <h1
            style={{
              fontSize: '2.2rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '8px',
            }}
          >
            Welcome, <span className="gradient-text">{displayName}</span>
          </h1>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              maxWidth: '650px',
            }}
          >
            <strong>DevMirror</strong> — Your AI Software Engineer Simulator. Practice algorithmic problem solving, automated evaluation, and engineering capabilities.
          </p>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div
          role="alert"
          style={{
            padding: '16px 20px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.25)',
            color: '#fb7185',
            fontSize: '0.9rem',
            marginBottom: '24px',
          }}
        >
          {error}
        </div>
      )}

      {/* Real Metrics & Statistics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          marginBottom: '36px',
        }}
      >
        {/* Problems Solved */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
              Problems Solved
            </span>
            <span
              style={{
                fontSize: '1.4rem',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
              }}
            >
              ✅
            </span>
          </div>
          <div
            data-testid="dashboard-problems-solved"
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1,
              marginBottom: '8px',
            }}
          >
            {progress?.totalSolved ?? 0}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Out of {progress?.totalProblems ?? 0} catalog problems
          </p>
        </div>

        {/* Submissions */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
              Submissions
            </span>
            <span
              style={{
                fontSize: '1.4rem',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
              }}
            >
              ⚡
            </span>
          </div>
          <div
            data-testid="dashboard-total-submissions"
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1,
              marginBottom: '8px',
            }}
          >
            {progress?.totalSubmissions ?? 0}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Total evaluations recorded
          </p>
        </div>

        {/* Acceptance Rate */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
              Acceptance Rate
            </span>
            <span
              style={{
                fontSize: '1.4rem',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
              }}
            >
              📈
            </span>
          </div>
          <div
            data-testid="dashboard-acceptance-rate"
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--accent-emerald)',
              lineHeight: 1,
              marginBottom: '8px',
            }}
          >
            {progress?.acceptanceRate ?? 0}%
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {progress?.acceptedSubmissions ?? 0} accepted solutions
          </p>
        </div>

        {/* Current Skill Level */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
              Current Skill Level
            </span>
            <span
              style={{
                fontSize: '1.4rem',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
              }}
            >
              🎯
            </span>
          </div>
          <div
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: 'var(--accent-amber)',
              lineHeight: 1.2,
              marginBottom: '8px',
            }}
          >
            {getSkillLevel(progress?.totalSolved)}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Evaluation tier based on verified test runs
          </p>
        </div>

        {/* Practice Streak */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
              Current Streak
            </span>
            <span
              style={{
                fontSize: '1.4rem',
                padding: '8px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
              }}
            >
              🔥
            </span>
          </div>
          <div
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--accent-amber)',
              lineHeight: 1,
              marginBottom: '8px',
            }}
          >
            {progress?.currentStreak ?? 0}
            <span style={{ fontSize: '1rem', fontWeight: 500, marginLeft: '6px' }}>
              {(progress?.currentStreak ?? 0) === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Active practice consistency
          </p>
        </div>
      </div>

      {/* Recent Activity Section */}
      {!isLoading && progress?.recentSubmissions && progress.recentSubmissions.length > 0 && (
        <div className="glass-panel" style={{ padding: '32px', marginBottom: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              Recent Activity
            </h2>
            <Link
              to="/submissions"
              style={{
                fontSize: '0.85rem',
                color: 'var(--accent-primary)',
                fontWeight: 600,
              }}
            >
              View Full History →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {progress.recentSubmissions.slice(0, 5).map((sub) => {
              const badge = getStatusBadge(sub.status)
              const subId = sub.id || sub.submissionId
              return (
                <div
                  key={subId}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(15, 21, 35, 0.5)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: badge.color,
                        backgroundColor: badge.bg,
                      }}
                    >
                      {badge.label}
                    </span>
                    <Link
                      to={`/problems/${sub.problemId}`}
                      style={{
                        color: 'var(--text-primary)',
                        fontWeight: 600,
                        fontSize: '0.92rem',
                      }}
                    >
                      {sub.problemTitle || `Problem #${sub.problemId}`}
                    </Link>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {formatTimeAgo(sub.submittedAt)}
                    </span>
                    <Link
                      to={`/submissions/${subId}`}
                      style={{
                        color: 'var(--accent-primary)',
                        fontWeight: 600,
                        fontSize: '0.82rem',
                      }}
                    >
                      Inspect →
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Quick Navigation Links */}
      <div
        className="glass-panel"
        style={{
          padding: '32px',
        }}
      >
        <h2
          style={{
            fontSize: '1.3rem',
            fontWeight: 700,
            marginBottom: '16px',
          }}
        >
          Quick Navigation
        </h2>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link
            to="/problems"
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>💻</span>
            <span>Browse Problems</span>
          </Link>
          <Link
            to="/submissions"
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>📜</span>
            <span>Submission History</span>
          </Link>
          <Link
            to="/progress"
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>📊</span>
            <span>View Progress</span>
          </Link>
          <Link
            to="/profile"
            style={{
              padding: '12px 24px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span>👤</span>
            <span>View Profile</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
