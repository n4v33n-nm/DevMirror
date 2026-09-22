import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const errors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.name.trim()) {
      errors.name = 'Full name is required'
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required'
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      errors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Confirm password is required'
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (apiError) {
      setApiError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    setApiError('')

    try {
      await register(formData.name.trim(), formData.email.trim(), formData.password)
      navigate('/login', {
        state: {
          successMessage: 'Registration successful! Please sign in with your credentials.',
        },
      })
    } catch (err) {
      const message = err.userMessage || 'Registration failed. Please verify your details.'
      setApiError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 150px)',
        padding: '32px 16px',
      }}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '500px',
          padding: '40px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(99, 102, 241, 0.1)',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '52px',
              height: '52px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 6px 16px rgba(99, 102, 241, 0.35)',
              fontSize: '1.6rem',
              marginBottom: '16px',
            }}
          >
            🚀
          </div>
          <h1
            style={{
              fontSize: '1.85rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '6px',
            }}
          >
            Create Your Account
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Join the DevMirror AI Engineering Simulator
          </p>
        </div>

        {/* API Error Alert */}
        {apiError && (
          <div
            role="alert"
            style={{
              marginBottom: '20px',
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              color: '#fb7185',
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span>⚠️</span>
            <span>{apiError}</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name Field */}
          <div style={{ marginBottom: '18px' }}>
            <label
              htmlFor="name"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ada Lovelace"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                border: fieldErrors.name
                  ? '1px solid var(--accent-rose)'
                  : '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocus={(e) => {
                if (!fieldErrors.name) e.target.style.borderColor = 'var(--accent-primary)'
              }}
              onBlur={(e) => {
                if (!fieldErrors.name) e.target.style.borderColor = 'var(--border-subtle)'
              }}
            />
            {fieldErrors.name && (
              <p
                style={{
                  marginTop: '4px',
                  fontSize: '0.82rem',
                  color: 'var(--accent-rose)',
                }}
              >
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div style={{ marginBottom: '18px' }}>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="developer@example.com"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                border: fieldErrors.email
                  ? '1px solid var(--accent-rose)'
                  : '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocus={(e) => {
                if (!fieldErrors.email) e.target.style.borderColor = 'var(--accent-primary)'
              }}
              onBlur={(e) => {
                if (!fieldErrors.email) e.target.style.borderColor = 'var(--border-subtle)'
              }}
            />
            {fieldErrors.email && (
              <p
                style={{
                  marginTop: '4px',
                  fontSize: '0.82rem',
                  color: 'var(--accent-rose)',
                }}
              >
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: '18px' }}>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                border: fieldErrors.password
                  ? '1px solid var(--accent-rose)'
                  : '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocus={(e) => {
                if (!fieldErrors.password) e.target.style.borderColor = 'var(--accent-primary)'
              }}
              onBlur={(e) => {
                if (!fieldErrors.password) e.target.style.borderColor = 'var(--border-subtle)'
              }}
            />
            {fieldErrors.password && (
              <p
                style={{
                  marginTop: '4px',
                  fontSize: '0.82rem',
                  color: 'var(--accent-rose)',
                }}
              >
                {fieldErrors.password}
              </p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div style={{ marginBottom: '24px' }}>
            <label
              htmlFor="confirmPassword"
              style={{
                display: 'block',
                marginBottom: '6px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                border: fieldErrors.confirmPassword
                  ? '1px solid var(--accent-rose)'
                  : '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocus={(e) => {
                if (!fieldErrors.confirmPassword) e.target.style.borderColor = 'var(--accent-primary)'
              }}
              onBlur={(e) => {
                if (!fieldErrors.confirmPassword) e.target.style.borderColor = 'var(--border-subtle)'
              }}
            />
            {fieldErrors.confirmPassword && (
              <p
                style={{
                  marginTop: '4px',
                  fontSize: '0.82rem',
                  color: 'var(--accent-rose)',
                }}
              >
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '13px 20px',
              borderRadius: 'var(--radius-sm)',
              background: isSubmitting
                ? 'rgba(99, 102, 241, 0.5)'
                : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontSize: '1rem',
              fontWeight: 600,
              boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              transition: 'all var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {isSubmitting ? (
              <>
                <span
                  style={{
                    width: '18px',
                    height: '18px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderTopColor: '#ffffff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
                <span>Creating account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        {/* Footer Switch to Login */}
        <div
          style={{
            marginTop: '28px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-subtle)',
            textAlign: 'center',
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
          }}
        >
          Already have an account?{' '}
          <Link
            to="/login"
            style={{
              color: 'var(--accent-primary)',
              fontWeight: 600,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
