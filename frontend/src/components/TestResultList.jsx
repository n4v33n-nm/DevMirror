import React, { useState } from 'react'

/**
 * LeetCode-style testcase evaluation outcomes.
 * Allows inspecting individual test cases via case tabs/pills.
 * Strictly guarantees that hidden test case expected outputs are never exposed.
 *
 * @param {{
 *   testResults: Array<{
 *     testCaseNumber?: number,
 *     testCaseId?: number,
 *     status: string,
 *     input?: string|null,
 *     actualOutput: string|null,
 *     expectedOutput?: string|null,
 *     executionTimeMs?: number|null,
 *     memoryUsedKb?: number|null,
 *     errorMessage?: string|null,
 *     hidden?: boolean
 *   }>,
 *   sampleTestCases?: Array<{
 *     id: number,
 *     input: string,
 *     expectedOutput: string,
 *     hidden: boolean
 *   }>
 * }} props
 */
export default function TestResultList({ testResults = [], testCases, sampleTestCases = [] }) {
  const effectiveResults = (testResults && testResults.length > 0) ? testResults : (testCases || [])
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0)
  const [prevResults, setPrevResults] = useState(effectiveResults)
  if (effectiveResults !== prevResults) {
    setPrevResults(effectiveResults)
    setSelectedCaseIndex(0)
  }

  if (!effectiveResults || effectiveResults.length === 0) {
    return null
  }

  // Create lookup for public sample test inputs/expected outputs by testCaseId
  const sampleMap = new Map()
  sampleTestCases.forEach((sample) => {
    if (sample && sample.id && !sample.hidden) {
      sampleMap.set(sample.id, sample)
    }
  })

  const getStatusDetails = (status) => {
    if (status === 'PASSED' || status === 'ACCEPTED') {
      return {
        label: 'Accepted',
        icon: '✓',
        color: 'var(--accent-emerald, #10b981)',
        bg: 'rgba(16, 185, 129, 0.12)',
        border: 'rgba(16, 185, 129, 0.3)',
      }
    }
    if (status === 'WRONG_ANSWER' || status === 'FAILED') {
      return {
        label: 'Wrong Answer',
        icon: '✗',
        color: 'var(--accent-rose, #f43f5e)',
        bg: 'rgba(244, 63, 94, 0.12)',
        border: 'rgba(244, 63, 94, 0.3)',
      }
    }
    if (status === 'TIME_LIMIT_EXCEEDED' || status === 'TIMEOUT') {
      return {
        label: 'Time Limit Exceeded',
        icon: '⏱',
        color: 'var(--accent-amber, #f59e0b)',
        bg: 'rgba(245, 158, 11, 0.12)',
        border: 'rgba(245, 158, 11, 0.3)',
      }
    }
    if (status === 'COMPILE_ERROR') {
      return {
        label: 'Compile Error',
        icon: '⚠️',
        color: 'var(--accent-rose, #f43f5e)',
        bg: 'rgba(244, 63, 94, 0.12)',
        border: 'rgba(244, 63, 94, 0.3)',
      }
    }
    return {
      label: status === 'RUNTIME_ERROR' ? 'Runtime Error' : 'Error',
      icon: '⚠️',
      color: 'var(--accent-rose, #f43f5e)',
      bg: 'rgba(244, 63, 94, 0.12)',
      border: 'rgba(244, 63, 94, 0.3)',
    }
  }

  const activeIndex = Math.min(Math.max(0, selectedCaseIndex), effectiveResults.length - 1)
  const activeResult = effectiveResults[activeIndex]
  const activeCaseNum = activeResult.testCaseNumber || (activeIndex + 1)
  const activeHidden = Boolean(activeResult.hidden)
  const activeSample = sampleMap.get(activeResult.testCaseId)
  const activeStatus = getStatusDetails(activeResult.status)

  const activeInput = activeResult.input ?? activeSample?.input ?? (activeHidden ? '...' : '')
  const activeActualOutput = activeResult.actualOutput != null ? activeResult.actualOutput : ''
  const activeExpectedOutput = activeHidden
    ? null
    : (activeResult.expectedOutput ?? activeSample?.expectedOutput ?? null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} data-testid="test-result-list">
      {/* LeetCode-style Case Tabs/Pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          paddingBottom: '4px',
        }}
        role="tablist"
        aria-label="Test Cases"
      >
        {effectiveResults.map((result, index) => {
          const caseNum = result.testCaseNumber || (index + 1)
          const isHidden = Boolean(result.hidden)
          const isSelected = index === activeIndex
          const statusInfo = getStatusDetails(result.status)

          return (
            <button
              key={result.testCaseId || index}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`test-case-pill-${caseNum}`}
              onClick={() => setSelectedCaseIndex(index)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: 'var(--radius-sm, 6px)',
                backgroundColor: isSelected ? 'rgba(99, 102, 241, 0.18)' : 'rgba(20, 26, 40, 0.7)',
                border: `1px solid ${isSelected ? 'var(--accent-primary, #6366f1)' : 'var(--border-subtle, rgba(255, 255, 255, 0.1))'}`,
                color: isSelected ? 'var(--text-primary, #fff)' : 'var(--text-secondary, #94a3b8)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                fontSize: '0.85rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: statusInfo.bg,
                  color: statusInfo.color,
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                }}
              >
                {statusInfo.icon}
              </span>
              <span style={{ fontWeight: 600 }}>Case {caseNum}</span>
              <span style={{ fontSize: '0.78rem', color: isSelected ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                {isHidden ? `Test Case ${caseNum} (Hidden)` : `Test Case ${caseNum}`}
              </span>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: statusInfo.color,
                }}
              >
                {statusInfo.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Selected Case Inspection Card */}
      <div
        style={{
          padding: '20px',
          borderRadius: 'var(--radius-sm, 8px)',
          backgroundColor: 'rgba(15, 21, 35, 0.7)',
          border: `1px solid ${activeResult.status === 'PASSED' || activeResult.status === 'ACCEPTED' ? 'var(--border-subtle, rgba(255, 255, 255, 0.1))' : activeStatus.border}`,
        }}
        data-testid={`selected-case-card-${activeCaseNum}`}
      >
        {/* Case Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
            borderBottom: '1px solid var(--border-subtle, rgba(255, 255, 255, 0.08))',
            paddingBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: activeStatus.bg,
                color: activeStatus.color,
                fontSize: '0.9rem',
                fontWeight: 'bold',
              }}
            >
              {activeStatus.icon}
            </span>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              {activeHidden ? `Case ${activeCaseNum} (Hidden)` : `Case ${activeCaseNum}`}
            </h3>
            <span
              style={{
                padding: '2px 8px',
                borderRadius: 'var(--radius-full, 9999px)',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: activeStatus.color,
                backgroundColor: activeStatus.bg,
                border: `1px solid ${activeStatus.border}`,
              }}
            >
              {activeStatus.label}
            </span>
          </div>

          {activeResult.executionTimeMs != null && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              {activeResult.executionTimeMs} ms
            </span>
          )}
        </div>

        {/* Error message */}
        {activeResult.errorMessage && (
          <div
            style={{
              marginBottom: '16px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm, 6px)',
              backgroundColor: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.25)',
              color: '#fb7185',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              whiteSpace: 'pre-wrap',
            }}
            data-testid="selected-case-error"
          >
            {activeResult.errorMessage}
          </div>
        )}

        {/* I/O Comparison */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Input */}
          <div>
            <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
              Input:
            </span>
            <pre
              data-testid="selected-case-input"
              style={{
                margin: 0,
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm, 6px)',
                backgroundColor: 'rgba(10, 13, 20, 0.85)',
                border: '1px solid var(--border-subtle, rgba(255, 255, 255, 0.1))',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {activeInput || '<empty>'}
            </pre>
          </div>

          {/* Your Output */}
          <div>
            <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
              Your Output:
            </span>
            <pre
              data-testid="selected-case-actual-output"
              style={{
                margin: 0,
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm, 6px)',
                backgroundColor: 'rgba(10, 13, 20, 0.85)',
                border: '1px solid var(--border-subtle, rgba(255, 255, 255, 0.1))',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: (activeResult.status === 'PASSED' || activeResult.status === 'ACCEPTED') ? 'var(--accent-emerald)' : 'var(--accent-rose)',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {activeActualOutput !== '' ? activeActualOutput : '<empty>'}
            </pre>
          </div>

          {/* Expected Output */}
          <div>
            <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
              Expected Output:
            </span>
            <pre
              data-testid="selected-case-expected-output"
              style={{
                margin: 0,
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm, 6px)',
                backgroundColor: 'rgba(10, 13, 20, 0.85)',
                border: '1px solid var(--border-subtle, rgba(255, 255, 255, 0.1))',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: activeHidden ? 'var(--text-muted)' : 'var(--accent-emerald)',
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {activeHidden ? 'Hidden' : (activeExpectedOutput != null ? activeExpectedOutput : '<empty>')}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}
