import React from 'react'

/**
 * Reusable Language Selector dropdown component for coding workspaces.
 * Matches DevMirror dark glassmorphism theme and enforces accessibility.
 *
 * @param {{
 *   selectedLanguage: string,
 *   onLanguageChange: (lang: string) => void,
 *   disabled?: boolean,
 *   availableLanguages?: string[]
 * }} props
 */
export default function LanguageSelector({
  selectedLanguage = 'Java',
  onLanguageChange,
  disabled = false,
  availableLanguages = ['Java'],
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <label
        htmlFor="language-select"
        style={{
          fontSize: '0.84rem',
          fontWeight: 600,
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        <span>Language:</span>
      </label>

      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        <select
          id="language-select"
          aria-label="Programming Language"
          value={selectedLanguage}
          disabled={disabled}
          onChange={(e) => onLanguageChange && onLanguageChange(e.target.value)}
          style={{
            appearance: 'none',
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            backgroundColor: 'rgba(15, 21, 35, 0.85)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-primary)',
            fontSize: '0.85rem',
            fontWeight: 600,
            padding: '5px 30px 5px 12px',
            cursor: disabled ? 'not-allowed' : 'pointer',
            outline: 'none',
            transition: 'border-color var(--transition-fast), box-shadow var(--transition-fast)',
            opacity: disabled ? 0.6 : 1,
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--accent-primary)'
            e.target.style.boxShadow = '0 0 0 2px rgba(99, 102, 241, 0.2)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--border-subtle)'
            e.target.style.boxShadow = 'none'
          }}
        >
          {availableLanguages.map((lang) => (
            <option
              key={lang}
              value={lang}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
              }}
            >
              {lang}
            </option>
          ))}
        </select>

        {/* Custom Caret Arrow */}
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '10px',
            pointerEvents: 'none',
            fontSize: '0.65rem',
            color: 'var(--text-secondary)',
            transition: 'transform var(--transition-fast)',
          }}
        >
          ▼
        </span>
      </div>
    </div>
  )
}
