import React from 'react'

const DEFAULT_LANGUAGES = ['Java', 'Python', 'C++', 'C', 'JavaScript']

const LANGUAGE_LABELS = {
  'Java': '☕ Java 17',
  'JAVA': '☕ Java 17',
  'Python': '🐍 Python 3',
  'PYTHON': '🐍 Python 3',
  'C++': '⚡ C++17',
  'CPP': '⚡ C++17',
  'C': '🔵 C',
  'JavaScript': '🟨 JavaScript',
  'JAVASCRIPT': '🟨 JavaScript',
}

/**
 * Reusable Language Selector dropdown component for coding workspaces.
 * Matches DevMirror dark glassmorphism theme and enforces accessibility.
 *
 * @param {{
 *   selectedLanguage: string,
 *   onLanguageChange: (lang: string) => void,
 *   disabled?: boolean,
 *   availableLanguages?: Array<string | { id: string, label: string }>
 * }} props
 */
export default function LanguageSelector({
  selectedLanguage = 'Java',
  onLanguageChange,
  disabled = false,
  availableLanguages = DEFAULT_LANGUAGES,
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
          {availableLanguages.map((item) => {
            const val = typeof item === 'object' ? item.id : item
            const display = typeof item === 'object' ? item.label : (LANGUAGE_LABELS[val] || val)
            return (
              <option
                key={val}
                value={val}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                }}
              >
                {display}
              </option>
            )
          })}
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
