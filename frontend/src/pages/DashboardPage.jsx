import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const displayName = user?.name || 'Developer'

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
            <strong>DevMirror</strong> — Your AI Software Engineer Simulator. Sharpen your algorithmic problem solving, automated evaluation, and engineering capabilities.
          </p>
        </div>
      </div>

      {/* Metrics & Statistics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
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
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1,
              marginBottom: '8px',
            }}
          >
            0
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Placeholder metric (Phase 9.2 connection)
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
            style={{
              fontSize: '2.4rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: 1,
              marginBottom: '8px',
            }}
          >
            0
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Placeholder metric (Phase 9.2 connection)
          </p>
        </div>

        {/* Skill Level */}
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
            Beginner
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Evaluation tier based on verified test runs
          </p>
        </div>
      </div>

      {/* Quick Actions & Platform Modules */}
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
