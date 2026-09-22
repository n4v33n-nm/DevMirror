import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ padding: '100px 0', textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '500px' }}>
        <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '16px' }}>
          404
        </div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '12px' }}>Page Not Found</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>
          The path you requested does not exist in the DevMirror application router.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 24px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--accent-primary)',
            color: '#ffffff',
            fontWeight: 600,
          }}
        >
          Return to Overview
        </Link>
      </div>
    </div>
  )
}
