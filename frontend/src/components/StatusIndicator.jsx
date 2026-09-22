import React from 'react'

/**
 * Reusable StatusIndicator component displaying an animated beacon dot
 * and a textual status label.
 *
 * @param {'UP' | 'DOWN' | 'PENDING'} status
 * @param {string} label
 */
export default function StatusIndicator({ status = 'PENDING', label }) {
  const getStatusColor = () => {
    switch (status) {
      case 'UP':
        return {
          bg: 'rgba(16, 185, 129, 0.12)',
          text: '#34d399',
          border: 'rgba(16, 185, 129, 0.3)',
          dot: '#10b981',
        }
      case 'DOWN':
        return {
          bg: 'rgba(244, 63, 94, 0.12)',
          text: '#fb7185',
          border: 'rgba(244, 63, 94, 0.3)',
          dot: '#f43f5e',
        }
      default:
        return {
          bg: 'rgba(245, 158, 11, 0.12)',
          text: '#fbbf24',
          border: 'rgba(245, 158, 11, 0.3)',
          dot: '#f59e0b',
        }
    }
  }

  const colors = getStatusColor()

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 14px',
        borderRadius: 'var(--radius-full)',
        backgroundColor: colors.bg,
        color: colors.text,
        border: `1px solid ${colors.border}`,
        fontSize: '0.85rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
      }}
    >
      <span
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: colors.dot,
          boxShadow: `0 0 10px ${colors.dot}`,
          animation: status === 'UP' ? 'pulse 2s infinite' : 'none',
        }}
      />
      {label || status}
    </span>
  )
}
