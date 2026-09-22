import React from 'react'

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--border-subtle)',
        padding: '36px 0',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
        }}
      >
        <div>
          <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>DevMirror</strong>
          {' '}— Developer Intelligence & Behavioral Analytics Platform
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <span>Java 17 + Spring Boot 3</span>
          <span>•</span>
          <span>React 18 + Vite</span>
          <span>•</span>
          <span>PostgreSQL</span>
        </div>
      </div>
    </footer>
  )
}
