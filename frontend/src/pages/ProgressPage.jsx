import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import analyticsService from '../services/analyticsService'
import progressService from '../services/progressService'

export default function ProgressPage() {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const normalizeAnalytics = (raw) => {
    if (!raw) return null

    // Structured DeveloperAnalyticsResponse format
    if (raw.overall) {
      const easyDiff = raw.difficulty?.find((d) => d.difficulty === 'EASY') || {}
      const medDiff = raw.difficulty?.find((d) => d.difficulty === 'MEDIUM') || {}
      const hardDiff = raw.difficulty?.find((d) => d.difficulty === 'HARD') || {}

      return {
        totalSolved: raw.overall.totalProblemsSolved ?? 0,
        totalAttempted: raw.overall.totalProblemsAttempted ?? 0,
        totalProblems: (raw.difficulty || []).reduce((acc, d) => acc + (d.totalProblems || 0), 0) || raw.overall.totalProblemsAttempted || 0,
        totalSubmissions: raw.overall.totalSubmissions ?? 0,
        acceptanceRate: raw.overall.acceptanceRate ?? 0,
        averageAttempts: raw.overall.averageAttemptsPerSolvedProblem ?? 0,
        avgExecutionTime: raw.overall.averageExecutionTimeMs ?? 0,
        avgMemoryUsed: raw.overall.averageMemoryUsedKb ?? 0,
        currentStreak: raw.streak?.currentStreak ?? 0,
        longestStreak: raw.streak?.longestStreak ?? 0,
        easySolved: easyDiff.solved ?? 0,
        easyTotal: easyDiff.totalProblems ?? easyDiff.attempted ?? 0,
        easyAttempted: easyDiff.attempted ?? 0,
        easyRate: easyDiff.acceptanceRate ?? 0,
        mediumSolved: medDiff.solved ?? 0,
        mediumTotal: medDiff.totalProblems ?? medDiff.attempted ?? 0,
        mediumAttempted: medDiff.attempted ?? 0,
        mediumRate: medDiff.acceptanceRate ?? 0,
        hardSolved: hardDiff.solved ?? 0,
        hardTotal: hardDiff.totalProblems ?? hardDiff.attempted ?? 0,
        hardAttempted: hardDiff.attempted ?? 0,
        hardRate: hardDiff.acceptanceRate ?? 0,
        categories: raw.categories || [],
        outcomes: raw.submissionOutcomes || [],
        activity: raw.activity || {},
        weeklyActivity: raw.weeklyActivity || [],
        recentSolvedProblems: raw.recentSolvedProblems || [],
      }
    }

    // Flat legacy format (e.g. from mock in existing tests)
    return {
      totalSolved: raw.totalSolved ?? 0,
      totalAttempted: raw.totalSolved ?? 0,
      totalProblems: raw.totalProblems ?? 0,
      totalSubmissions: raw.totalSubmissions ?? 0,
      acceptedSubmissions: raw.acceptedSubmissions ?? 0,
      acceptanceRate: raw.acceptanceRate ?? 0,
      averageAttempts: 0,
      avgExecutionTime: 0,
      avgMemoryUsed: 0,
      currentStreak: raw.currentStreak ?? 0,
      longestStreak: raw.currentStreak ?? 0,
      easySolved: raw.easySolved ?? 0,
      easyTotal: raw.easyTotal ?? 0,
      easyAttempted: raw.easySolved ?? 0,
      easyRate: raw.easyTotal > 0 ? Math.round((raw.easySolved / raw.easyTotal) * 100) : 0,
      mediumSolved: raw.mediumSolved ?? 0,
      mediumTotal: raw.mediumTotal ?? 0,
      mediumAttempted: raw.mediumSolved ?? 0,
      mediumRate: raw.mediumTotal > 0 ? Math.round((raw.mediumSolved / raw.mediumTotal) * 100) : 0,
      hardSolved: raw.hardSolved ?? 0,
      hardTotal: raw.hardTotal ?? 0,
      hardAttempted: raw.hardSolved ?? 0,
      hardRate: raw.hardTotal > 0 ? Math.round((raw.hardSolved / raw.hardTotal) * 100) : 0,
      categories: (raw.categoryProgress || []).map((c) => ({
        category: c.category,
        solved: c.solved,
        totalProblems: c.total,
        attempted: c.solved,
        acceptanceRate: c.percentage,
      })),
      outcomes: [],
      activity: {},
      weeklyActivity: [],
      recentSolvedProblems: raw.recentSolvedProblems || [],
    }
  }

  const fetchProgress = async () => {
    setIsLoading(true)
    setError('')
    try {
      let rawData
      try {
        rawData = await analyticsService.getAnalytics()
      } catch {
        // Fallback to progressService for backwards compatibility with tests
        rawData = await progressService.getUserProgress()
      }
      setData(normalizeAnalytics(rawData))
    } catch (err) {
      setError(err?.userMessage || 'Failed to retrieve progress statistics. Please verify backend connectivity.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchProgress()
  }, [])

  const formatCategoryName = (cat) => {
    if (!cat) return ''
    const names = {
      ARRAY: 'Arrays',
      STRING: 'Strings',
      LINKED_LIST: 'Linked Lists',
      STACK: 'Stacks',
      QUEUE: 'Queues',
      HASHING: 'Hash Tables',
      TREE: 'Trees',
      GRAPH: 'Graphs',
      DP: 'Dynamic Programming',
      GREEDY: 'Greedy',
      SORTING: 'Sorting',
      SEARCHING: 'Searching',
    }
    return names[cat] || cat.charAt(0) + cat.slice(1).toLowerCase().replace('_', ' ')
  }

  const getOutcomeStyle = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return { label: 'Accepted', color: '#34d399', bg: 'rgba(16, 185, 129, 0.12)' }
      case 'WRONG_ANSWER':
        return { label: 'Wrong Answer', color: '#fb7185', bg: 'rgba(244, 63, 94, 0.12)' }
      case 'COMPILE_ERROR':
        return { label: 'Compile Error', color: '#fbbf24', bg: 'rgba(245, 158, 11, 0.12)' }
      case 'RUNTIME_ERROR':
        return { label: 'Runtime Error', color: '#f87171', bg: 'rgba(239, 68, 68, 0.12)' }
      case 'TIME_LIMIT_EXCEEDED':
        return { label: 'Time Limit Exceeded', color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.12)' }
      case 'ERROR':
      default:
        return { label: 'System Error', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.12)' }
    }
  }

  if (isLoading) {
    return (
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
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
          Calculating problem solving analytics...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="container" style={{ padding: '60px 24px', textAlign: 'center' }}>
        <div
          className="glass-panel"
          style={{
            maxWidth: '560px',
            margin: '0 auto',
            padding: '40px',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>⚠️</div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px' }}>
            Progress Unavailable
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
            {error || 'Unable to retrieve your progress statistics at this time.'}
          </p>
          <button
            type="button"
            onClick={fetchProgress}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.92rem',
              cursor: 'pointer',
              border: 'none',
            }}
          >
            Retry Analytics
          </button>
        </div>
      </div>
    )
  }

  const isBrandNewUser = data.totalSubmissions === 0
  const easyPercent = data.easyTotal > 0 ? Math.round((data.easySolved / data.easyTotal) * 100) : 0
  const mediumPercent = data.mediumTotal > 0 ? Math.round((data.mediumSolved / data.mediumTotal) * 100) : 0
  const hardPercent = data.hardTotal > 0 ? Math.round((data.hardSolved / data.hardTotal) * 100) : 0

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: '2.2rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: '8px',
          }}
        >
          Developer <span className="gradient-text">Analytics Engine</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
          Live database telemetry tracking solved challenges, difficulty tiers, error patterns, and coding consistency.
        </p>
      </div>

      {/* Empty State Banner for Brand-New User */}
      {isBrandNewUser && (
        <div
          className="glass-panel"
          style={{
            padding: '36px',
            marginBottom: '32px',
            textAlign: 'center',
            border: '1px dashed rgba(99, 102, 241, 0.35)',
            backgroundColor: 'rgba(99, 102, 241, 0.04)',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🎯</div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>
            Start solving problems to see your developer analytics.
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              maxWidth: '600px',
              margin: '0 auto 20px',
            }}
          >
            You have not recorded any submissions yet. Solve problems in the catalog to unlock real-time execution telemetry, difficulty distributions, and coding streak metrics.
          </p>
          <Link
            to="/problems"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 26px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            <span>💻</span>
            <span>Browse Problem Catalog</span>
          </Link>
        </div>
      )}

      {/* Top High-Level Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '32px',
        }}
      >
        {/* Problems Solved */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Problems Solved
          </div>
          <div data-testid="progress-problems-solved" style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {data.totalSolved}
            {data.totalProblems > 0 && (
              <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: 500, marginLeft: '6px' }}>
                / {data.totalProblems}
              </span>
            )}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            {data.totalAttempted} problems attempted
          </p>
        </div>

        {/* Acceptance Rate */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Acceptance Rate
          </div>
          <div data-testid="progress-acceptance-rate" style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-emerald)', lineHeight: 1 }}>
            {`${data.acceptanceRate}%`}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Avg {data.averageAttempts} attempts per solve
          </p>
        </div>

        {/* Total Submissions */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Total Submissions
          </div>
          <div data-testid="progress-total-submissions" style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {data.totalSubmissions}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Verified evaluations recorded
          </p>
        </div>

        {/* Active Streak */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
            Current Streak
          </div>
          <div data-testid="progress-current-streak" style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-amber)', lineHeight: 1 }}>
            {data.currentStreak}
            <span style={{ fontSize: '1.1rem', fontWeight: 500, marginLeft: '6px' }}>
              {data.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Longest streak: {data.longestStreak} days
          </p>
        </div>
      </div>

      {/* Difficulty Breakdown */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px' }}>
          Difficulty Breakdown
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Easy */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-emerald)' }}>
                Easy
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <strong>{data.easySolved}</strong> / {data.easyTotal} ({easyPercent}%)
              </span>
            </div>
            <div
              style={{
                height: '10px',
                borderRadius: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${easyPercent}%`,
                  height: '100%',
                  backgroundColor: 'var(--accent-emerald)',
                  borderRadius: '5px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>

          {/* Medium */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-amber)' }}>
                Medium
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <strong>{data.mediumSolved}</strong> / {data.mediumTotal} ({mediumPercent}%)
              </span>
            </div>
            <div
              style={{
                height: '10px',
                borderRadius: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${mediumPercent}%`,
                  height: '100%',
                  backgroundColor: 'var(--accent-amber)',
                  borderRadius: '5px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>

          {/* Hard */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-rose)' }}>
                Hard
              </span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <strong>{data.hardSolved}</strong> / {data.hardTotal} ({hardPercent}%)
              </span>
            </div>
            <div
              style={{
                height: '10px',
                borderRadius: '5px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${hardPercent}%`,
                  height: '100%',
                  backgroundColor: 'var(--accent-rose)',
                  borderRadius: '5px',
                  transition: 'width 0.4s ease',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Activity Analytics & Weekly Timeline */}
      {data.weeklyActivity && data.weeklyActivity.length > 0 && (
        <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              Activity Telemetry
            </h2>
            <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>
                Today: <strong style={{ color: 'var(--text-primary)' }}>{data.activity.submissionsToday ?? 0}</strong> subs (
                <strong style={{ color: '#34d399' }}>{data.activity.problemsSolvedToday ?? 0}</strong> solved)
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                This Week: <strong style={{ color: 'var(--text-primary)' }}>{data.activity.submissionsThisWeek ?? 0}</strong> subs
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                This Month: <strong style={{ color: 'var(--text-primary)' }}>{data.activity.submissionsThisMonth ?? 0}</strong> subs
              </span>
            </div>
          </div>

          {/* Clean 7-day Bar Chart */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '140px', paddingTop: '20px', gap: '12px' }}>
            {data.weeklyActivity.map((day) => {
              const maxSubs = Math.max(1, ...data.weeklyActivity.map((d) => d.submissions))
              const barHeight = Math.max(8, Math.round((day.submissions / maxSubs) * 90))
              const dateLabel = day.date ? day.date.slice(5) : ''

              return (
                <div
                  key={day.date}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    height: '100%',
                    justifyContent: 'flex-end',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: day.submissions > 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {day.submissions}
                  </span>
                  <div
                    title={`${day.date}: ${day.submissions} submissions, ${day.solved} solved`}
                    style={{
                      width: '100%',
                      maxWidth: '36px',
                      height: `${barHeight}px`,
                      borderRadius: '4px',
                      background: day.solved > 0
                        ? 'linear-gradient(180deg, #34d399, #059669)'
                        : day.submissions > 0
                        ? 'linear-gradient(180deg, #6366f1, #4f46e5)'
                        : 'rgba(255, 255, 255, 0.05)',
                      transition: 'height 0.3s ease',
                    }}
                  />
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {dateLabel}
                  </span>
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '14px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: '#34d399' }} /> Solved
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: '#6366f1' }} /> Submissions
            </span>
          </div>
        </div>
      )}

      {/* Submission Outcomes / Mistake Patterns */}
      {data.outcomes && data.outcomes.length > 0 && (
        <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
            Submission Outcomes & Patterns
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '14px',
            }}
          >
            {data.outcomes.map((item) => {
              const style = getOutcomeStyle(item.status)
              return (
                <div
                  key={item.status}
                  style={{
                    padding: '16px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'rgba(15, 21, 35, 0.5)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  <span
                    style={{
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: style.color,
                      backgroundColor: style.bg,
                      alignSelf: 'flex-start',
                    }}
                  >
                    {style.label}
                  </span>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                    {item.count}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Total occurrences
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Category Progress */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '20px' }}>
          Category Progress
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '18px',
          }}
        >
          {data.categories && data.categories.map((cat) => {
            const total = cat.totalProblems ?? cat.total ?? 0
            const hasProblems = total > 0 || cat.attempted > 0
            const percentage = cat.acceptanceRate ?? cat.percentage ?? 0
            return (
              <div
                key={cat.category}
                style={{
                  padding: '16px 20px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(15, 21, 35, 0.6)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                    {formatCategoryName(cat.category)}
                  </span>
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontFamily: 'var(--font-mono)',
                      color: hasProblems ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontWeight: 700,
                    }}
                  >
                    {hasProblems ? `${percentage}%` : '0%'}
                  </span>
                </div>

                <div
                  style={{
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${percentage}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                      borderRadius: '4px',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span>{cat.solved} solved</span>
                  <span>{total > 0 ? `${total} total` : `${cat.attempted ?? 0} attempted`}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Solved Challenges */}
      {data.recentSolvedProblems && data.recentSolvedProblems.length > 0 && (
        <div className="glass-panel" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>
            Recently Solved Challenges
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {data.recentSolvedProblems.map((title, idx) => (
              <span
                key={idx}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#34d399',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                <span>✓</span>
                <span>{title}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
