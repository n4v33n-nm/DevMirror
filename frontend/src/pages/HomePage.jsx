import React from 'react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const pillars = [
    {
      icon: '🧠',
      title: 'Problem Solving Dynamics',
      tagline: 'Algorithmic Thinking & Approach',
      description:
        'Analyzes how a developer decomposes complex requirements, experiments with prototypes, and optimizes space-time complexity from first draft to final code.',
      accent: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.05))',
      border: 'rgba(99, 102, 241, 0.2)',
    },
    {
      icon: '📐',
      title: 'Code Craft & Quality',
      tagline: 'Complexity & Architecture',
      description:
        'Tracks code structure, cyclomatic complexity trends, modularity, clean code principles, and identifies technical debt accumulation across iterations.',
      accent: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(16, 185, 129, 0.05))',
      border: 'rgba(6, 182, 212, 0.2)',
    },
    {
      icon: '🔬',
      title: 'Debugging & Root Cause',
      tagline: 'Error Recovery & Diagnostics',
      description:
        'Measures time-to-first-fix, reproduction strategy, error log exploration patterns, and developer resilience when encountering runtime obstacles.',
      accent: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(244, 63, 94, 0.05))',
      border: 'rgba(245, 158, 11, 0.2)',
    },
    {
      icon: '🐙',
      title: 'GitHub & Project Velocity',
      tagline: 'Collaboration & Growth',
      description:
        'Holistic assessment of pull request review depth, commit atomicity, release cadence, and continuous longitudinal skill progression over months and years.',
      accent: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.05))',
      border: 'rgba(139, 92, 246, 0.2)',
    },
  ]

  return (
    <div style={{ padding: '60px 0 80px 0' }}>
      <div className="container">
        {/* Hero Section */}
        <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 64px auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              color: '#a5b4fc',
              fontSize: '0.88rem',
              fontWeight: 600,
              marginBottom: '24px',
            }}
          >
            <span>✨</span> Developer Intelligence Platform
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              marginBottom: '20px',
            }}
          >
            Reflect, Understand, and Elevate Your <span className="gradient-text">Engineering Craft</span>
          </h1>

          <p
            style={{
              fontSize: '1.2rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '36px',
            }}
          >
            DevMirror is a secure developer analytics platform that analyzes how software engineers solve coding
            challenges, write clean code, debug failures, contribute to GitHub repositories, and improve over time.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link
              to="/status"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 28px',
                borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '1rem',
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.35)',
                transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(99, 102, 241, 0.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(99, 102, 241, 0.35)'
              }}
            >
              Test Backend Connectivity →
            </Link>
          </div>
        </div>

        {/* Analytics Pillars Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
            marginBottom: '60px',
          }}
        >
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="glass-panel"
              style={{
                padding: '32px 28px',
                background: pillar.accent,
                borderColor: pillar.border,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontSize: '2rem',
                  marginBottom: '16px',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                }}
              >
                {pillar.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '6px' }}>{pillar.title}</h3>
              <span
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--text-muted)',
                  marginBottom: '14px',
                }}
              >
                {pillar.tagline}
              </span>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stack Overview Card */}
        <div
          className="glass-panel"
          style={{
            padding: '32px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>
              Clean, Scalable Architecture
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Separated Frontend (React, Vite, Axios) and Backend (Java 17, Spring Boot 3, Spring Data JPA, PostgreSQL)
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                padding: '6px 12px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              controller / service / repository / entity
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
