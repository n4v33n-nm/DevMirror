import React from 'react'
import { Link } from 'react-router-dom'

export default function SubmissionsPage() {
  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div
        className="glass-panel"
        style={{
          padding: '48px',
          textAlign: 'center',
          maxWidth: '700px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            fontSize: '2rem',
            marginBottom: '20px',
          }}
        >
          📜
        </div>
        <h1
          style={{
            fontSize: '1.85rem',
            fontWeight: 800,
            marginBottom: '12px',
          }}
        >
          Submission History
        </h1>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            lineHeight: 1.6,
            marginBottom: '28px',
          }}
        >
          Execution records, test verdicts, runtime benchmarks, and memory telemetry will be displayed here in <strong>Phase 9.2</strong>.
        </p>
        <Link
          to="/dashboard"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '0.92rem',
          }}
        >
          ← Return to Dashboard
        </Link>
      </div>
    </div>
  )
}
