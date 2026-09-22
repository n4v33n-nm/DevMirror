import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(10, 13, 20, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
        }}
      >
        {/* Brand Logo */}
        <Link
          to={isAuthenticated ? '/dashboard' : '/'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '1.25rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
              fontSize: '1.2rem',
            }}
          >
            🪞
          </span>
          <span>
            Dev<span className="gradient-text">Mirror</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/dashboard') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/dashboard') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Dashboard
              </Link>
              <Link
                to="/problems"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/problems') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/problems') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Problems
              </Link>
              <Link
                to="/submissions"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/submissions') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/submissions') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Submissions
              </Link>
              <Link
                to="/progress"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/progress') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/progress') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Progress
              </Link>
              <Link
                to="/profile"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/profile') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/profile') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Profile
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Platform Overview
              </Link>
              <Link
                to="/status"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: isActive('/status') ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive('/status') ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Diagnostics
              </Link>
            </>
          )}
        </nav>

        {/* Authentication Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {isAuthenticated ? (
            <>
              <span
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  display: 'none',
                }}
                className="user-greeting"
              >
                {user?.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.25)',
                  color: '#fb7185',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(244, 63, 94, 0.2)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(244, 63, 94, 0.1)'
                }}
              >
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                style={{
                  padding: '8px 18px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#ffffff',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
