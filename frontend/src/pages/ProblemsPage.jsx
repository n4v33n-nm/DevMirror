import React, { useState, useEffect, useMemo } from 'react'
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
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)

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

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedDifficulty, selectedCategory, selectedStatus, searchQuery, pageSize])

  // Compute counts for difficulty tabs
  const difficultyCounts = useMemo(() => {
    const counts = { ALL: problems.length, EASY: 0, MEDIUM: 0, HARD: 0 }
    problems.forEach((p) => {
      const diff = (p.difficulty || '').toUpperCase()
      if (counts[diff] !== undefined) {
        counts[diff]++
      }
    })
    return counts
  }, [problems])

  // Extract unique categories and counts
  const categoryCounts = useMemo(() => {
    const map = {}
    problems.forEach((p) => {
      if (p.category) {
        const cat = p.category.toUpperCase()
        map[cat] = (map[cat] || 0) + 1
      }
    })
    return map
  }, [problems])

  const availableCategories = useMemo(() => {
    return Object.keys(categoryCounts).sort()
  }, [categoryCounts])

  // Filter problems locally by difficulty, category, status, and search query
  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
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
  }, [problems, selectedDifficulty, selectedCategory, selectedStatus, searchQuery])

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / pageSize))
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages)
  const startIndex = (safeCurrentPage - 1) * pageSize
  const endIndex = Math.min(startIndex + pageSize, filteredProblems.length)
  const paginatedProblems = filteredProblems.slice(startIndex, endIndex)

  // Generate page numbers for pagination controls
  const pageNumbers = useMemo(() => {
    const pages = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (safeCurrentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages)
      } else if (safeCurrentPage >= totalPages - 3) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, '...', safeCurrentPage - 1, safeCurrentPage, safeCurrentPage + 1, '...', totalPages)
      }
    }
    return pages
  }, [totalPages, safeCurrentPage])

  const solvedCount = useMemo(() => {
    return problems.filter((p) => Boolean(p.solved)).length
  }, [problems])

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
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
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '750px' }}>
              Explore the curated collection of 100 core DSA challenges across 15 essential computer science domains.
              Solve in Java 17, Python 3, C++17, C11, or JavaScript with isolated sandbox evaluation.
            </p>
          </div>

          {/* Quick Stats Pill */}
          {!isLoading && !error && problems.length > 0 && (
            <div
              className="glass-panel"
              style={{
                padding: '12px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                fontSize: '0.88rem',
              }}
            >
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Catalog
                </span>
                <span style={{ fontWeight: 800, color: 'var(--accent-primary)', fontSize: '1.2rem' }}>
                  {problems.length}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginLeft: '4px' }}>problems</span>
              </div>
              <div style={{ width: '1px', height: '28px', backgroundColor: 'var(--border-subtle)' }} />
              <div>
                <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Solved
                </span>
                <span style={{ fontWeight: 800, color: '#34d399', fontSize: '1.2rem' }}>
                  {solvedCount}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginLeft: '4px' }}>/ {problems.length}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '20px',
          marginBottom: '24px',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {['ALL', 'EASY', 'MEDIUM', 'HARD'].map((diff) => {
              const isSelected = selectedDifficulty === diff
              const count = difficultyCounts[diff] ?? 0
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  style={{
                    padding: '7px 14px',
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
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>{diff === 'ALL' ? 'All Difficulties' : diff.charAt(0) + diff.slice(1).toLowerCase()}</span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      padding: '1px 6px',
                      borderRadius: '10px',
                      backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                      color: isSelected ? '#ffffff' : 'var(--text-muted)',
                    }}
                  >
                    {count}
                  </span>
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
            justifyContent: 'space-between',
            gap: '16px',
            paddingTop: '12px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          {/* Status Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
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

          {/* Category Dropdown & Items Per Page */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                <option value="ALL">All Categories ({problems.length})</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat} ({categoryCounts[cat] || 0})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Per page:
              </span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                style={{
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(15, 21, 35, 0.8)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  outline: 'none',
                  cursor: 'pointer',
                }}
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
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

      {/* Results Header & Counter */}
      {!isLoading && !error && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
            padding: '0 4px',
          }}
        >
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            {filteredProblems.length === 0 ? (
              '0 problems found'
            ) : (
              <>
                Showing <strong style={{ color: 'var(--text-primary)' }}>{startIndex + 1}–{endIndex}</strong> of{' '}
                <strong style={{ color: 'var(--text-primary)' }}>{filteredProblems.length}</strong> problems
                {filteredProblems.length !== problems.length && (
                  <span style={{ color: 'var(--text-muted)', marginLeft: '6px' }}>
                    (filtered from {problems.length} total)
                  </span>
                )}
              </>
            )}
          </span>

          {filteredProblems.length > 0 && totalPages > 1 && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Page {safeCurrentPage} of {totalPages}
            </span>
          )}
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
              {paginatedProblems.map((problem) => (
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

          {/* Pagination Controls */}
          {filteredProblems.length > 0 && totalPages > 1 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
                marginTop: '32px',
                flexWrap: 'wrap',
              }}
            >
              {/* Prev Button */}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safeCurrentPage === 1}
                style={{
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: safeCurrentPage === 1 ? 'var(--text-muted)' : 'var(--text-primary)',
                  cursor: safeCurrentPage === 1 ? 'not-allowed' : 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  opacity: safeCurrentPage === 1 ? 0.5 : 1,
                  transition: 'all var(--transition-fast)',
                }}
              >
                ← Prev
              </button>

              {/* Page Number Buttons */}
              {pageNumbers.map((num, idx) => {
                if (num === '...') {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      style={{
                        padding: '0 6px',
                        color: 'var(--text-muted)',
                        fontSize: '0.85rem',
                      }}
                    >
                      ...
                    </span>
                  )
                }

                const isActive = safeCurrentPage === num
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setCurrentPage(num)}
                    style={{
                      minWidth: '34px',
                      height: '34px',
                      padding: '0 10px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.05)',
                      border: isActive ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                      color: isActive ? '#ffffff' : 'var(--text-primary)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 700 : 500,
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    {num}
                  </button>
                )
              })}

              {/* Next Button */}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safeCurrentPage === totalPages}
                style={{
                  padding: '7px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: safeCurrentPage === totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
                  cursor: safeCurrentPage === totalPages ? 'not-allowed' : 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  opacity: safeCurrentPage === totalPages ? 0.5 : 1,
                  transition: 'all var(--transition-fast)',
                }}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
