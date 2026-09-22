import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user } = useAuth()

  const formattedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Recently'

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <div
        className="glass-panel"
        style={{
          maxWidth: '640px',
          margin: '0 auto',
          padding: '40px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.8rem',
              boxShadow: '0 8px 20px rgba(99, 102, 241, 0.35)',
            }}
          >
            👨‍💻
          </div>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '4px' }}>
              {user?.name || 'Developer Profile'}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Authenticated User Credentials & Identity
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(15, 21, 35, 0.6)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>User ID</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{user?.id ?? '—'}</span>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(15, 21, 35, 0.6)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name</span>
            <span style={{ fontWeight: 600 }}>{user?.name ?? '—'}</span>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(15, 21, 35, 0.6)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</span>
            <span style={{ fontWeight: 600 }}>{user?.email ?? '—'}</span>
          </div>

          <div
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(15, 21, 35, 0.6)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Member Since</span>
            <span style={{ fontWeight: 600 }}>{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
