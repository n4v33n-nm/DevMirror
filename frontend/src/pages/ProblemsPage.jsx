import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import problemService from '../services/problemService'
import DifficultyBadge from '../components/DifficultyBadge'

export default function ProblemsPage() {
  const [problems, setProblems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('ALL')
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [selectedStatus, setSelectedStatus] = useState('ALL') // 'ALL' | 'SOLVED' | 'UNSOLVED'
  const [searchQuery, setSearchQuery] = useState('')

  const fetchProblems = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await problemService.getProblems()
      setProblems(data || [])
    } catch (err) {
      setError(err.userMessage || 'Failed to load problems. Please verify backend connectivity.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProblems()
  }, [])

  // Extract unique categories from loaded problems
  const availableCategories = Array.from(
    new Set(problems.map((p) => p.category).filter(Boolean))
  )

  // Filter problems locally by difficulty, category, status, and search query
  const filteredProblems = problems.filter((problem) => {
    const matchesDifficulty =
      selectedDifficulty === 'ALL' ||
      (problem.difficulty || '').toUpperCase() === selectedDifficulty

    const matchesCategory =
      selectedCategory === 'ALL' ||
      (problem.category || '').toUpperCase() === selectedCategory

    const isSolved = Boolean(problem.solved)
    const matchesStatus =
      selectedStatus === 'ALL' ||
      (selectedStatus === 'SOLVED' && isSolved) ||
      (selectedStatus === 'UNSOLVED' && !isSolved)

    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      (problem.title || '').toLowerCase().includes(query) ||
      (problem.category || '').toLowerCase().includes(query)

    return matchesDifficulty && matchesCategory && matchesStatus && matchesSearch
  })

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: '2.2rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '8px',
          }}
        >
          Coding <span className="gradient-text">Problems</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Explore algorithmic challenges, practice Java implementations, and evaluate your solutions against isolated test sandboxes.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '20px',
          marginBottom: '28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {/* First Row: Difficulty Tabs & Search */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          {/* Difficulty Filter Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((diff) => {
              const isSelected = selectedDifficulty === diff
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  style={{
                    padding: '7px 16px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                    backgroundColor: isSelected
                      ? 'var(--accent-primary)'
                      : 'rgba(255, 255, 255, 0.05)',
                    border: isSelected
                      ? '1px solid var(--accent-primary)'
                      : '1px solid var(--border-subtle)',
                  }}
                >
                  {diff === 'ALL' ? 'All Difficulties' : diff.charAt(0) + diff.slice(1).toLowerCase()}
                </button>
              )
            })}
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', minWidth: '240px', flex: '1 1 240px', maxWidth: '360px' }}>
            <input
              type="text"
              placeholder="Search problems or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.88rem',
                outline: 'none',
                transition: 'border-color var(--transition-fast)',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'var(--accent-primary)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'var(--border-subtle)'
              }}
            />
          </div>
        </div>

        {/* Second Row: Status Filter & Category Filter */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '16px',
            paddingTop: '12px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          {/* Status Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Status:
            </span>
            {[
              { key: 'ALL', label: 'All' },
              { key: 'SOLVED', label: '✓ Solved' },
              { key: 'UNSOLVED', label: '○ Unsolved' },
            ].map(({ key, label }) => {
              const isSelected = selectedStatus === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedStatus(key)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)',
                    backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                    border: isSelected ? '1px solid var(--border-subtle)' : '1px solid transparent',
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>

          {/* Category Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="ALL">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 0',
            gap: '16px',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              border: '3px solid rgba(99, 102, 241, 0.2)',
              borderTopColor: 'var(--accent-primary)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
            }}
          />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Loading problem catalog...
          </p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {/* Error Alert */}
      {!isLoading && error && (
        <div
          role="alert"
          style={{
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            color: '#fb7185',
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          <p style={{ fontWeight: 600, marginBottom: '12px' }}>{error}</p>
          <button
            type="button"
            onClick={fetchProblems}
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Retry Loading
          </button>
        </div>
      )}

      {/* Problem Cards List */}
      {!isLoading && !error && (
        <>
          {filteredProblems.length === 0 ? (
            <div
              className="glass-panel"
              style={{
                padding: '48px',
                textAlign: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              <p style={{ fontSize: '1.05rem', marginBottom: '8px' }}>
                No problems match your current filter or search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDifficulty('ALL')
                  setSelectedCategory('ALL')
                  setSelectedStatus('ALL')
                  setSearchQuery('')
                }}
                style={{
                  color: 'var(--accent-primary)',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {filteredProblems.map((problem) => (
                <div
                  key={problem.id}
                  className="glass-panel"
                  style={{
                    padding: '20px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '20px',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      {/* Solved status indicator */}
                      <span
                        data-testid={`problem-solved-indicator-${problem.id}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          fontSize: '0.85rem',
                          fontWeight: 800,
                          color: problem.solved ? '#34d399' : 'var(--text-muted)',
                          backgroundColor: problem.solved ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                          border: problem.solved ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid var(--border-subtle)',
                        }}
                        title={problem.solved ? 'Solved' : 'Unsolved'}
                      >
                        {problem.solved ? '✓' : '○'}
                      </span>

                      <Link
                        to={`/problems/${problem.id}`}
                        style={{
                          fontSize: '1.18rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          transition: 'color var(--transition-fast)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = 'var(--accent-primary)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'var(--text-primary)'
                        }}
                      >
                        {problem.title}
                      </Link>

                      <DifficultyBadge difficulty={problem.difficulty} />

                      {problem.category && (
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontFamily: 'var(--font-mono)',
                            padding: '2px 8px',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {problem.category}
                        </span>
                      )}

                      <span
                        style={{
                          fontSize: '0.78rem',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'rgba(99, 102, 241, 0.1)',
                          border: '1px solid rgba(99, 102, 241, 0.25)',
                          color: '#a5b4fc',
                          fontWeight: 600,
                        }}
                      >
                        {problem.supportedLanguage || 'Java'}
                      </span>
                    </div>

                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        lineHeight: 1.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {problem.description}
                    </p>
                  </div>

                  <Link
                    to={`/problems/${problem.id}`}
                    style={{
                      padding: '10px 20px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    <span>Solve</span>
                    <span>→</span>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
