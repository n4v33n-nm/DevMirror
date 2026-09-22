import React from 'react'
import Editor from '@monaco-editor/react'

/**
 * Monaco Code Editor configured for DevMirror Java coding environment.
 * @param {{
 *   value: string,
 *   onChange: (val: string) => void,
 *   language?: string,
 *   readOnly?: boolean,
 *   height?: string
 * }} props
 */
export default function CodeEditor({
  value,
  onChange,
  language = 'java',
  readOnly = false,
  height = '420px',
}) {
  const handleEditorChange = (val) => {
    if (onChange) {
      onChange(val || '')
    }
  }

  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
        backgroundColor: '#1e1e1e',
      }}
    >
      <Editor
        height="100%"
        language={language.toLowerCase()}
        value={value}
        theme="vs-dark"
        onChange={handleEditorChange}
        options={{
          readOnly,
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', Menlo, Monaco, Consolas, monospace",
          fontLigatures: true,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          insertSpaces: true,
          minimap: { enabled: false },
          formatOnPaste: true,
          formatOnType: true,
          wordWrap: 'on',
          renderLineHighlight: 'all',
          cursorBlinking: 'smooth',
          bracketPairColorization: { enabled: true },
        }}
        loading={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              backgroundColor: '#1e1e1e',
              color: 'var(--text-secondary)',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                border: '3px solid rgba(99, 102, 241, 0.2)',
                borderTopColor: 'var(--accent-primary)',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
              }}
            />
            <span style={{ fontSize: '0.88rem' }}>Loading Monaco Code Editor...</span>
          </div>
        }
      />
    </div>
  )
}
