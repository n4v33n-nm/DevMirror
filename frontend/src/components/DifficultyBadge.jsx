import React from 'react'

/**
 * Reusable Difficulty badge with DevMirror semantic theme colors.
 * @param {{ difficulty: string }} props
 */
export default function DifficultyBadge({ difficulty }) {
  const norm = (difficulty || '').toUpperCase()

  let color = 'var(--accent-emerald)'
  let bg = 'rgba(16, 185, 129, 0.12)'
  let border = 'rgba(16, 185, 129, 0.3)'
  let label = 'Easy'

  if (norm === 'MEDIUM') {
    color = 'var(--accent-amber)'
    bg = 'rgba(245, 158, 11, 0.12)'
    border = 'rgba(245, 158, 11, 0.3)'
    label = 'Medium'
  } else if (norm === 'HARD') {
    color = 'var(--accent-rose)'
    bg = 'rgba(244, 63, 94, 0.12)'
    border = 'rgba(244, 63, 94, 0.3)'
    label = 'Hard'
  }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.78rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        color,
        backgroundColor: bg,
        border: `1px solid ${border}`,
        lineHeight: 1.2,
      }}
    >
      {label}
    </span>
  )
}
