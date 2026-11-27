import React, { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import problemService from '../services/problemService'
import submissionService from '../services/submissionService'
import codeService from '../services/codeService'
import DifficultyBadge from '../components/DifficultyBadge'
import CodeEditor from '../components/CodeEditor'
import TestResultList from '../components/TestResultList'
import SubmissionHistory from '../components/SubmissionHistory'
import LanguageSelector from '../components/LanguageSelector'
import { getStarterCode, getMonacoLanguage } from '../utils/starterCodeTemplates'

export default function ProblemWorkspacePage() {
  const params = useParams()
  const problemId = params.id || params.problemId

  // Problem & Test Case State
  const [problem, setProblem] = useState(null)
  const [sampleTestCases, setSampleTestCases] = useState([])
  const [isLoadingProblem, setIsLoadingProblem] = useState(true)
  const [problemError, setProblemError] = useState('')

  // Editor State
  const [sourceCode, setSourceCode] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('Java')
  const [_codeByLanguage, setCodeByLanguage] = useState({})
  const [activeTab, setActiveTab] = useState('description') // 'description' | 'submissions'

  // Custom Test Case & Transient Run State
  const [customInput, setCustomInput] = useState('')
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [runResult, setRunResult] = useState(null)
  const [runCaseResults, setRunCaseResults] = useState({})
  const [runError, setRunError] = useState('')
  const [bottomTab, setBottomTab] = useState('testcase') // 'testcase' | 'submission'

  // Submission & Evaluation State
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [evaluationError, setEvaluationError] = useState('')

  // Evaluated Test Case Results from Submission (authoritative)
  const [testCaseResults, setTestCaseResults] = useState([])
  const [lastAction, setLastAction] = useState(null) // 'run' | 'submit' | null

  // Submissions History State
  const [recentSubmissions, setRecentSubmissions] = useState([])
  const [isLoadingSubmissions, setIsLoadingSubmissions] = useState(false)

  // Fetch Problem Details & Public Sample Cases
  const loadProblemData = useCallback(async () => {
    setIsLoadingProblem(true)
    setProblemError('')
    try {
      const [problemData, testCasesData] = await Promise.all([
        problemService.getProblemById(problemId),
        problemService.getProblemTestCases(problemId),
      ])
      setProblem(problemData)
      const samples = (testCasesData || []).filter((tc) => !tc.hidden)
      setSampleTestCases(samples)
      
      const initialCodeMap = {}
      const langs = ['Java', 'Python', 'C++', 'C', 'JavaScript']
      langs.forEach((lang) => {
        initialCodeMap[lang] = getStarterCode(problemData.title, lang, problemData.starterCode)
      })
      setCodeByLanguage(initialCodeMap)
      setSelectedLanguage('Java')
      setSourceCode(initialCodeMap['Java'] || problemData.starterCode || '')
      if (samples.length > 0) {
        setCustomInput(samples[0].input || '')
        setSelectedCaseIndex(0)
      } else {
        setSelectedCaseIndex('custom')
      }
    } catch (err) {
      setProblemError(err.userMessage || 'Failed to load problem details.')
    } finally {
      setIsLoadingProblem(false)
    }
  }, [problemId])

  // Fetch Submissions for this problem
  const loadSubmissions = useCallback(async () => {
    setIsLoadingSubmissions(true)
    try {
      const allSubmissions = await submissionService.getUserSubmissions()
      // Filter submissions for current problem
      const problemSubs = (allSubmissions || []).filter(
        (sub) => String(sub.problemId) === String(problemId)
      )
      setRecentSubmissions(problemSubs)
    } catch (err) {
      console.warn('Could not load user submissions:', err)
    } finally {
      setIsLoadingSubmissions(false)
    }
  }, [problemId])

  useEffect(() => {
    loadProblemData()
    loadSubmissions()
  }, [loadProblemData, loadSubmissions])

  // Handle Source Code Change
  const handleCodeChange = (newCode) => {
    setSourceCode(newCode)
    setCodeByLanguage((prev) => ({
      ...prev,
      [selectedLanguage]: newCode,
    }))
  }

  // Handle Language Change with State Preservation
  const handleLanguageChange = (newLanguage) => {
    setCodeByLanguage((prev) => {
      const updated = {
        ...prev,
        [selectedLanguage]: sourceCode,
      }
      const nextCode = updated[newLanguage] !== undefined
        ? updated[newLanguage]
        : getStarterCode(problem?.title, newLanguage, problem?.starterCode)
      setSourceCode(nextCode)
      return updated
    })
    setSelectedLanguage(newLanguage)
  }

  // Reset to starter code
  const handleResetCode = () => {
    const template = getStarterCode(problem?.title, selectedLanguage, problem?.starterCode)
    setSourceCode(template)
    setCodeByLanguage((prev) => ({
      ...prev,
      [selectedLanguage]: template,
    }))
  }

  // Handle Select Sample or Custom Testcase
  const handleSelectTestCase = (index) => {
    setSelectedCaseIndex(index)
    if (index === 'custom') {
      return
    }
    if (testCaseResults && testCaseResults.length > 0) {
      setLastAction('submit')
      const targetCase = testCaseResults[index]
      if (targetCase) {
        if (targetCase.hidden) {
          setCustomInput('...')
        } else {
          setCustomInput(targetCase.input || '')
        }
        return
      }
    }
    if (sampleTestCases[index]) {
      setCustomInput(sampleTestCases[index].input || '')
    }
  }

  // Handle Transient Run Code (does NOT create a submission)
  const handleRunCode = async () => {
    if (!sourceCode.trim() || isRunning || isEvaluating) return

    setIsRunning(true)
    setRunError('')
    setRunResult(null)
    setRunCaseResults({})
    setLastAction('run')
    setBottomTab('testcase')

    try {
      const isCustom = selectedCaseIndex === 'custom'
      const targetCase = !isCustom ? displayCases[selectedCaseIndex] : null

      const result = await codeService.runCode({
        problemId,
        language: selectedLanguage,
        sourceCode,
        input: customInput,
      })

      const runVerdict = result.verdict || result.status
      const actualOut = result.actualOutput !== undefined && result.actualOutput !== null
        ? result.actualOutput
        : result.output
      const expectedOut = targetCase?.hidden
        ? null
        : (result.expectedOutput !== undefined && result.expectedOutput !== null
            ? result.expectedOutput
            : targetCase?.expectedOutput ?? null)

      if (!isCustom) {
        setRunCaseResults((prev) => ({
          ...prev,
          [selectedCaseIndex]: {
            status: runVerdict,
            actualOutput: actualOut,
            expectedOutput: expectedOut,
            executionTimeMs: result.executionTimeMs,
            memoryUsedKb: result.memoryUsedKb,
            errorMessage: result.errorMessage,
            compilerOutput: result.compilerOutput,
          },
        }))
      }
      setRunResult(result)
    } catch (err) {
      setRunError(err.userMessage || 'Execution failed. Please check your code and try again.')
    } finally {
      setIsRunning(false)
    }
  }

  // Handle Submission / Evaluation (creates a permanent submission)
  const handleSubmitCode = async () => {
    if (!sourceCode.trim() || isEvaluating || isRunning) return

    setIsEvaluating(true)
    setEvaluationError('')
    setSubmissionResult(null)
    setLastAction('submit')
    setBottomTab('submission')

    try {
      const result = await submissionService.createSubmission({
        problemId,
        language: selectedLanguage,
        sourceCode,
      })
      setRunResult(null)
      setRunCaseResults({})
      setSubmissionResult(result)
      const evaluatedCases = result.testResults || result.testCases || []
      setTestCaseResults(evaluatedCases)
      setLastAction('submit')
      if (result.status === 'ACCEPTED') {
        setProblem((prev) => (prev ? { ...prev, solved: true } : prev))
      }
      // If any testcase failed, automatically select the first failing case for immediate inspection
      const firstFailedIdx = evaluatedCases.findIndex(
        (tc) => tc.status === 'WRONG_ANSWER' || tc.status === 'FAILED' || tc.status === 'TIME_LIMIT_EXCEEDED' || tc.status === 'RUNTIME_ERROR' || tc.status === 'COMPILE_ERROR'
      )
      if (firstFailedIdx !== -1) {
        setSelectedCaseIndex(firstFailedIdx)
        if (!evaluatedCases[firstFailedIdx].hidden) {
          setCustomInput(evaluatedCases[firstFailedIdx].input || '')
        } else {
          setCustomInput('...')
        }
      } else if (evaluatedCases.length > 0) {
        setSelectedCaseIndex(0)
        if (!evaluatedCases[0].hidden) {
          setCustomInput(evaluatedCases[0].input || '')
        }
      }
      // Refresh submission history in background
      loadSubmissions()
    } catch (err) {
      setEvaluationError(err.userMessage || 'Evaluation failed. Please verify your solution and try again.')
    } finally {
      setIsEvaluating(false)
    }
  }

  // Loading view
  if (isLoadingProblem) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '70vh',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(99, 102, 241, 0.2)',
            borderTopColor: 'var(--accent-primary)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Loading workspace and problem details...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  // Error view (e.g. 404)
  if (problemError || !problem) {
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
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>
            Problem Not Found
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
            {problemError || 'The requested coding problem could not be located.'}
          </p>
          <Link
            to="/problems"
            style={{
              display: 'inline-flex',
              padding: '10px 20px',
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.92rem',
            }}
          >
            ← Back to Problem Catalog
          </Link>
        </div>
      </div>
    )
  }

  // Calculate verdict styling
  const verdict = submissionResult?.status
  let verdictTitle = ''
  let verdictColor = 'var(--text-primary)'
  let verdictBg = 'rgba(15, 21, 35, 0.6)'
  let verdictBorder = 'var(--border-subtle)'

  if (verdict === 'ACCEPTED') {
    verdictTitle = '✓ Accepted'
    verdictColor = 'var(--accent-emerald)'
    verdictBg = 'rgba(16, 185, 129, 0.12)'
    verdictBorder = 'rgba(16, 185, 129, 0.3)'
  } else if (verdict === 'WRONG_ANSWER') {
    verdictTitle = '✗ Wrong Answer'
    verdictColor = 'var(--accent-rose)'
    verdictBg = 'rgba(244, 63, 94, 0.12)'
    verdictBorder = 'rgba(244, 63, 94, 0.3)'
  } else if (verdict === 'COMPILE_ERROR') {
    verdictTitle = '⚠️ Compile Error'
    verdictColor = 'var(--accent-amber)'
    verdictBg = 'rgba(245, 158, 11, 0.12)'
    verdictBorder = 'rgba(245, 158, 11, 0.3)'
  } else if (verdict === 'RUNTIME_ERROR') {
    verdictTitle = '💥 Runtime Error'
    verdictColor = 'var(--accent-rose)'
    verdictBg = 'rgba(244, 63, 94, 0.12)'
    verdictBorder = 'rgba(244, 63, 94, 0.3)'
  } else if (verdict === 'TIME_LIMIT_EXCEEDED') {
    verdictTitle = '⏱ Time Limit Exceeded'
    verdictColor = 'var(--accent-amber)'
    verdictBg = 'rgba(245, 158, 11, 0.12)'
    verdictBorder = 'rgba(245, 158, 11, 0.3)'
  } else if (verdict === 'ERROR') {
    verdictTitle = '⚠️ Evaluation Error'
    verdictColor = 'var(--accent-rose)'
    verdictBg = 'rgba(244, 63, 94, 0.12)'
    verdictBorder = 'rgba(244, 63, 94, 0.3)'
  }

  const getRunStatusDetails = (status) => {
    switch (status) {
      case 'EXECUTED':
      case 'SUCCEEDED':
      case 'NO_EXPECTED_OUTPUT':
        return {
          title: '✓ Run Succeeded',
          color: '#34d399',
          bg: 'rgba(16, 185, 129, 0.1)',
          border: 'rgba(16, 185, 129, 0.3)',
        }
      case 'ACCEPTED':
      case 'PASSED':
      case 'SUCCESS':
        return {
          title: '✓ Accepted',
          color: '#34d399',
          bg: 'rgba(16, 185, 129, 0.1)',
          border: 'rgba(16, 185, 129, 0.3)',
        }
      case 'WRONG_ANSWER':
      case 'FAILED':
        return {
          title: '✗ Wrong Answer',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
      case 'COMPILE_ERROR':
      case 'COMPILATION_ERROR':
        return {
          title: '✗ Compile Error',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'RUNTIME_ERROR':
        return {
          title: '✗ Runtime Error',
          color: '#f87171',
          bg: 'rgba(239, 68, 68, 0.1)',
          border: 'rgba(239, 68, 68, 0.3)',
        }
      case 'TIME_LIMIT_EXCEEDED':
      case 'TIMEOUT':
        return {
          title: '✗ Time Limit Exceeded',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'MEMORY_LIMIT_EXCEEDED':
        return {
          title: '✗ Memory Limit Exceeded',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'ERROR':
      case 'INTERNAL_ERROR':
      case 'EXECUTION_ERROR':
        return {
          title: '✗ Execution Error',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
      default:
        return {
          title: status ? `✗ ${status.replace(/_/g, ' ')}` : '✗ Execution Error',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
    }
  }

  const getTestCaseStatusDetails = (status) => {
    switch (status) {
      case 'ACCEPTED':
      case 'PASSED':
        return {
          title: '✓ Accepted',
          color: '#34d399',
          bg: 'rgba(16, 185, 129, 0.1)',
          border: 'rgba(16, 185, 129, 0.3)',
        }
      case 'WRONG_ANSWER':
      case 'FAILED':
        return {
          title: '✗ Wrong Answer',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
      case 'COMPILE_ERROR':
      case 'COMPILATION_ERROR':
        return {
          title: '✗ Compile Error',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'RUNTIME_ERROR':
        return {
          title: '✗ Runtime Error',
          color: '#f87171',
          bg: 'rgba(239, 68, 68, 0.1)',
          border: 'rgba(239, 68, 68, 0.3)',
        }
      case 'TIME_LIMIT_EXCEEDED':
      case 'TIMEOUT':
        return {
          title: '✗ Time Limit Exceeded',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'MEMORY_LIMIT_EXCEEDED':
        return {
          title: '✗ Memory Limit Exceeded',
          color: '#fbbf24',
          bg: 'rgba(245, 158, 11, 0.1)',
          border: 'rgba(245, 158, 11, 0.3)',
        }
      case 'ERROR':
      case 'INTERNAL_ERROR':
      case 'EXECUTION_ERROR':
        return {
          title: '✗ Execution Error',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
      default:
        return {
          title: status ? `✗ ${status.replace(/_/g, ' ')}` : '✗ Execution Error',
          color: '#fb7185',
          bg: 'rgba(244, 63, 94, 0.1)',
          border: 'rgba(244, 63, 94, 0.3)',
        }
    }
  }

  const getCaseButtonStatus = (status) => {
    if (status === 'PASSED' || status === 'ACCEPTED') {
      return {
        icon: '✓',
        text: 'Accepted',
        color: '#34d399',
        bg: 'rgba(16, 185, 129, 0.15)',
        border: 'rgba(16, 185, 129, 0.35)',
      }
    }
    if (status === 'WRONG_ANSWER' || status === 'FAILED') {
      return {
        icon: '✗',
        text: 'Wrong Answer',
        color: '#fb7185',
        bg: 'rgba(244, 63, 94, 0.15)',
        border: 'rgba(244, 63, 94, 0.35)',
      }
    }
    if (status === 'TIME_LIMIT_EXCEEDED' || status === 'TIMEOUT') {
      return {
        icon: '⏱',
        text: 'Time Limit',
        color: '#fbbf24',
        bg: 'rgba(245, 158, 11, 0.15)',
        border: 'rgba(245, 158, 11, 0.35)',
      }
    }
    if (status === 'COMPILE_ERROR') {
      return {
        icon: '⚠️',
        text: 'Compile Error',
        color: '#fb7185',
        bg: 'rgba(244, 63, 94, 0.15)',
        border: 'rgba(244, 63, 94, 0.35)',
      }
    }
    if (status === 'RUNTIME_ERROR') {
      return {
        icon: '💥',
        text: 'Runtime Error',
        color: '#f87171',
        bg: 'rgba(239, 68, 68, 0.15)',
        border: 'rgba(239, 68, 68, 0.35)',
      }
    }
    return null
  }

  // Derive test cases to display in Testcase tab:
  // Combines submission evaluation results, transient run results per-case, and sample cases.
  const displayCases = (testCaseResults && testCaseResults.length > 0)
    ? testCaseResults.map((tcRes, idx) => {
        const sample = sampleTestCases.find((s) => s.id === tcRes.testCaseId) || sampleTestCases[idx]
        const runRes = runCaseResults[idx]
        return {
          id: tcRes.testCaseId || sample?.id || idx,
          number: tcRes.testCaseNumber || (idx + 1),
          status: runRes?.status ?? tcRes.status,
          hidden: Boolean(tcRes.hidden),
          input: tcRes.hidden ? '...' : (tcRes.input ?? sample?.input ?? ''),
          actualOutput: runRes?.actualOutput ?? tcRes.actualOutput,
          expectedOutput: tcRes.hidden ? null : (runRes?.expectedOutput ?? tcRes.expectedOutput ?? sample?.expectedOutput ?? null),
          executionTimeMs: runRes?.executionTimeMs ?? tcRes.executionTimeMs,
          memoryUsedKb: runRes?.memoryUsedKb ?? tcRes.memoryUsedKb,
          errorMessage: runRes?.errorMessage ?? tcRes.errorMessage,
        }
      })
    : sampleTestCases.map((tc, idx) => {
        const runRes = runCaseResults[idx]
        return {
          id: tc.id || idx,
          number: idx + 1,
          status: runRes?.status ?? null,
          hidden: Boolean(tc.hidden),
          input: tc.input || '',
          actualOutput: runRes?.actualOutput ?? null,
          expectedOutput: tc.hidden ? null : (runRes?.expectedOutput ?? tc.expectedOutput ?? null),
          executionTimeMs: runRes?.executionTimeMs ?? null,
          memoryUsedKb: runRes?.memoryUsedKb ?? null,
          errorMessage: runRes?.errorMessage ?? null,
        }
      })

  const isCustomCase = selectedCaseIndex === 'custom'
  const currentCase = !isCustomCase ? displayCases[selectedCaseIndex] : null
  const hasEvaluation = !isCustomCase && currentCase && currentCase.status != null

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 72px)',
        overflow: 'hidden',
      }}
    >
      {/* Workspace Sub-Header */}
      <div
        style={{
          padding: '10px 24px',
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'rgba(10, 13, 20, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link
            to="/problems"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
              transition: 'color var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)'
            }}
          >
            <span>←</span>
            <span>Problems</span>
          </Link>
          <span style={{ color: 'var(--border-subtle)' }}>/</span>
          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{problem.title}</span>
          <DifficultyBadge difficulty={problem.difficulty} />
          {problem.solved && (
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#34d399',
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              ✓ Solved
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Language Selector */}
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onLanguageChange={handleLanguageChange}
            disabled={isEvaluating || isRunning}
            availableLanguages={['Java', 'Python', 'C++', 'C', 'JavaScript']}
          />

          {/* Reset Code Button */}
          <button
            type="button"
            onClick={handleResetCode}
            disabled={isEvaluating || isRunning}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'transparent',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              fontSize: '0.82rem',
              fontWeight: 500,
              cursor: isEvaluating || isRunning ? 'not-allowed' : 'pointer',
              transition: 'all var(--transition-fast)',
            }}
            title="Reset code to original starter template"
          >
            Reset Starter
          </button>

          {/* Run Code Button (Transient Execution) */}
          <button
            type="button"
            data-testid="run-code-button"
            onClick={handleRunCode}
            disabled={isRunning || isEvaluating}
            style={{
              padding: '7px 18px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: isRunning || isEvaluating ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: isRunning || isEvaluating ? 'var(--text-muted)' : 'var(--text-primary)',
              fontSize: '0.88rem',
              fontWeight: 600,
              cursor: isRunning || isEvaluating ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all var(--transition-fast)',
            }}
          >
            {isRunning ? (
              <>
                <span
                  style={{
                    width: '14px',
                    height: '14px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderTopColor: '#ffffff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
                <span>Running...</span>
              </>
            ) : (
              <>
                <span>▶</span>
                <span>Run Code</span>
              </>
            )}
          </button>

          {/* Submit Button (Permanent Evaluation) */}
          <button
            type="button"
            data-testid="submit-solution-button"
            onClick={handleSubmitCode}
            disabled={isEvaluating || isRunning}
            style={{
              padding: '7px 20px',
              borderRadius: 'var(--radius-sm)',
              background: isEvaluating || isRunning
                ? 'rgba(99, 102, 241, 0.5)'
                : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: '#ffffff',
              fontSize: '0.88rem',
              fontWeight: 700,
              cursor: isEvaluating || isRunning ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.35)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all var(--transition-fast)',
            }}
          >
            {isEvaluating ? (
              <>
                <span
                  style={{
                    width: '14px',
                    height: '14px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderTopColor: '#ffffff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }}
                />
                <span>Evaluating...</span>
              </>
            ) : (
              <>
                <span>🚀</span>
                <span>Submit Solution</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Two-Panel Workspace Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(360px, 42%) 1fr',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        {/* ================================================================= */}
        {/* LEFT PANEL: Problem Details & Submissions */}
        {/* ================================================================= */}
        <div
          style={{
            borderRight: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            backgroundColor: 'rgba(10, 13, 20, 0.5)',
          }}
        >
          {/* Tabs Bar */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--border-subtle)',
              padding: '0 16px',
              backgroundColor: 'rgba(15, 21, 35, 0.6)',
              flexShrink: 0,
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab('description')}
              style={{
                padding: '12px 18px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: activeTab === 'description' ? 'var(--text-primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'description' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                background: 'none',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              Description
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('submissions')}
              style={{
                padding: '12px 18px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: activeTab === 'submissions' ? 'var(--text-primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'submissions' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                background: 'none',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              Submissions ({recentSubmissions.length})
            </button>
          </div>

          {/* Tab Content */}
          <div
            style={{
              padding: '24px',
              overflowY: 'auto',
              flex: 1,
            }}
          >
            {activeTab === 'description' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Title & Metadata */}
                <div>
                  <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>
                    {problem.title}
                  </h1>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <DifficultyBadge difficulty={problem.difficulty} />
                    {problem.solved && (
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#34d399',
                          backgroundColor: 'rgba(16, 185, 129, 0.12)',
                          border: '1px solid rgba(16, 185, 129, 0.3)',
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                        }}
                      >
                        ✓ Solved
                      </span>
                    )}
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
                  </div>
                </div>

                {/* Description Body */}
                <div
                  style={{
                    color: 'var(--text-primary)',
                    fontSize: '0.94rem',
                    lineHeight: 1.7,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {problem.description}
                </div>

                {/* Sample Public Test Cases (Examples) */}
                {sampleTestCases.length > 0 && (
                  <div>
                    <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px' }}>
                      Sample Examples
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {sampleTestCases.map((sample, idx) => (
                        <div
                          key={sample.id || idx}
                          style={{
                            padding: '14px',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'rgba(15, 21, 35, 0.7)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <span
                            style={{
                              display: 'block',
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              color: 'var(--accent-primary)',
                              marginBottom: '6px',
                            }}
                          >
                            Example {idx + 1}:
                          </span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
                            <div>
                              <strong style={{ color: 'var(--text-secondary)' }}>Input: </strong>
                              <code
                                style={{
                                  backgroundColor: 'rgba(10, 13, 20, 0.8)',
                                  padding: '2px 6px',
                                  borderRadius: '4px',
                                  color: 'var(--text-primary)',
                                }}
                              >
                                {sample.input || '<empty>'}
                              </code>
                            </div>
                            <div>
                              <strong style={{ color: 'var(--text-secondary)' }}>Output: </strong>
                              <code
                                style={{
                                  backgroundColor: 'rgba(10, 13, 20, 0.8)',
                                  padding: '2px 6px',
                                  borderRadius: '4px',
                                  color: 'var(--accent-emerald)',
                                }}
                              >
                                {sample.expectedOutput || '<empty>'}
                              </code>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Constraints */}
                {problem.constraints && (
                  <div>
                    <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '10px' }}>
                      Constraints
                    </h2>
                    <pre
                      style={{
                        padding: '14px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'rgba(15, 21, 35, 0.7)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.85rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {problem.constraints}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
                  Submission Records
                </h2>
                <SubmissionHistory
                  submissions={recentSubmissions}
                  isLoading={isLoadingSubmissions}
                />
              </div>
            )}
          </div>
        </div>

        {/* ================================================================= */}
        {/* RIGHT PANEL: Monaco Editor + Evaluation Results */}
        {/* ================================================================= */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            backgroundColor: '#1e1e1e',
          }}
        >
          {/* Code Editor Section */}
          <div style={{ flex: '1 1 55%', minHeight: '260px', overflow: 'hidden' }}>
            <CodeEditor
              value={sourceCode}
              onChange={handleCodeChange}
              language={getMonacoLanguage(selectedLanguage)}
              height="100%"
            />
          </div>

          {/* Results & Evaluation Panel */}
          <div
            style={{
              flex: '1 1 45%',
              borderTop: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-primary)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Panel Header with Tabs */}
            <div
              style={{
                padding: '0 20px',
                borderBottom: '1px solid var(--border-subtle)',
                backgroundColor: 'rgba(15, 21, 35, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
                height: '42px',
              }}
            >
              {/* Tab Navigation */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '100%' }}>
                <button
                  type="button"
                  data-testid="tab-testcase"
                  onClick={() => setBottomTab('testcase')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    height: '100%',
                    padding: '0 12px',
                    background: 'none',
                    border: 'none',
                    borderBottom: bottomTab === 'testcase' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    color: bottomTab === 'testcase' ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontSize: '0.85rem',
                    fontWeight: bottomTab === 'testcase' ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <span>📋</span>
                  <span>Testcase</span>
                </button>
                <button
                  type="button"
                  data-testid="tab-submission"
                  onClick={() => setBottomTab('submission')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    height: '100%',
                    padding: '0 12px',
                    background: 'none',
                    border: 'none',
                    borderBottom: bottomTab === 'submission' ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    color: bottomTab === 'submission' ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontSize: '0.85rem',
                    fontWeight: bottomTab === 'submission' ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <span>🚀</span>
                  <span>Submission Result</span>
                  {submissionResult && (
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: (submissionResult.status === 'ACCEPTED' || submissionResult.verdict === 'ACCEPTED') ? '#10b981' : '#f43f5e',
                      }}
                    />
                  )}
                </button>
              </div>

              {/* Execution Info on Header Right */}
              {/* Execution Info on Header Right */}
              {bottomTab === 'testcase' && (() => {
                const execTime = (hasEvaluation && currentCase?.executionTimeMs != null)
                  ? currentCase.executionTimeMs
                  : runResult?.executionTimeMs
                const memUsed = (hasEvaluation && currentCase?.memoryUsedKb != null)
                  ? currentCase.memoryUsedKb
                  : runResult?.memoryUsedKb

                if (execTime == null) return null
                return (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>Runtime: <strong style={{ color: 'var(--text-primary)' }}>{execTime} ms</strong></span>
                    {memUsed != null && (
                      <span>Memory: <strong style={{ color: 'var(--text-primary)' }}>{memUsed} KB</strong></span>
                    )}
                  </div>
                )
              })()}
              {bottomTab === 'submission' && submissionResult?.executionTimeMs != null && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <span>Runtime: <strong style={{ color: 'var(--text-primary)' }}>{submissionResult.executionTimeMs} ms</strong></span>
                  {submissionResult.memoryUsedKb != null && (
                    <span>Memory: <strong style={{ color: 'var(--text-primary)' }}>{submissionResult.memoryUsedKb} KB</strong></span>
                  )}
                </div>
              )}
            </div>

            {/* Panel Body */}
            <div
              style={{
                padding: '16px 20px',
                overflowY: 'auto',
                flex: 1,
              }}
            >
              {bottomTab === 'testcase' ? (
                /* ================================================================= */
                /* TESTCASE TAB: Custom Input + Evaluated / Run Results              */
                /* ================================================================= */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Overall Submission Result summary banner if submitted */}
                  {submissionResult && (
                    <div
                      data-testid="overall-submission-result"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '8px 14px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: verdictBg,
                        border: `1px solid ${verdictBorder}`,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                          Overall Submission Result:
                        </span>
                        <span style={{ fontSize: '0.9rem', fontWeight: 800, color: verdictColor }}>
                          {verdictTitle}
                        </span>
                      </div>
                      {submissionResult.passedTests != null && submissionResult.totalTests != null && (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {submissionResult.passedTests} / {submissionResult.totalTests} passed
                        </span>
                      )}
                    </div>
                  )}

                  {/* Testcase Selector Buttons */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                      {displayCases.map((tc, idx) => {
                        const statusInfo = getCaseButtonStatus(tc.status)
                        const isSelected = selectedCaseIndex === idx
                        return (
                          <button
                            key={tc.id || idx}
                            type="button"
                            data-testid={`case-button-${tc.number}`}
                            onClick={() => handleSelectTestCase(idx)}
                            style={{
                              padding: '5px 12px',
                              borderRadius: 'var(--radius-sm)',
                              border: isSelected
                                ? '1px solid var(--accent-primary)'
                                : (statusInfo ? `1px solid ${statusInfo.border}` : '1px solid var(--border-subtle)'),
                              backgroundColor: isSelected
                                ? 'rgba(99, 102, 241, 0.2)'
                                : (statusInfo ? statusInfo.bg : 'rgba(255, 255, 255, 0.03)'),
                              color: isSelected ? '#c7d2fe' : 'var(--text-secondary)',
                              fontSize: '0.82rem',
                              fontWeight: isSelected ? 700 : 500,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              transition: 'all var(--transition-fast)',
                            }}
                          >
                            <span>{statusInfo ? `${statusInfo.icon} ` : ''}Case {tc.number}{tc.hidden ? ' (Hidden)' : ''}</span>
                          </button>
                        )
                      })}
                      <button
                        type="button"
                        data-testid="case-button-custom"
                        onClick={() => handleSelectTestCase('custom')}
                        style={{
                          padding: '5px 12px',
                          borderRadius: 'var(--radius-sm)',
                          border: selectedCaseIndex === 'custom'
                            ? '1px solid var(--accent-primary)'
                            : '1px solid var(--border-subtle)',
                          backgroundColor: selectedCaseIndex === 'custom'
                            ? 'rgba(99, 102, 241, 0.2)'
                            : 'rgba(255, 255, 255, 0.03)',
                          color: selectedCaseIndex === 'custom' ? '#c7d2fe' : 'var(--text-secondary)',
                          fontSize: '0.82rem',
                          fontWeight: selectedCaseIndex === 'custom' ? 700 : 500,
                          cursor: 'pointer',
                          transition: 'all var(--transition-fast)',
                        }}
                      >
                        Custom Input
                      </button>
                    </div>

                    {/* Input Textarea */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <label
                          htmlFor="testcase-input-field"
                          style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                        >
                          Input:
                        </label>
                      </div>
                      <textarea
                        id="testcase-input-field"
                        data-testid="testcase-input"
                        value={hasEvaluation && currentCase?.hidden ? '...' : customInput}
                        readOnly={hasEvaluation && currentCase?.hidden}
                        onChange={(e) => {
                          if (!(hasEvaluation && currentCase?.hidden)) {
                            setCustomInput(e.target.value)
                          }
                        }}
                        placeholder="Enter test input, e.g. [2,7,11,15]\n9"
                        rows={3}
                        style={{
                          width: '100%',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.85rem',
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: '#161b22',
                          border: '1px solid var(--border-subtle)',
                          color: hasEvaluation && currentCase?.hidden ? 'var(--text-muted)' : 'var(--text-primary)',
                          resize: 'vertical',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  {/* Output Section */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Output:
                      </span>
                    </div>

                    {/* Running State */}
                    {isRunning && (
                      <div
                        style={{
                          padding: '24px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.02)',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div
                          style={{
                            width: '28px',
                            height: '28px',
                            border: '3px solid rgba(99, 102, 241, 0.2)',
                            borderTopColor: 'var(--accent-primary)',
                            borderRadius: '50%',
                            animation: 'spin 0.8s linear infinite',
                          }}
                        />
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                          Executing in Docker sandbox...
                        </p>
                      </div>
                    )}

                    {/* Run Error State */}
                    {runError && !isRunning && (
                      <div
                        role="alert"
                        style={{
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'rgba(244, 63, 94, 0.1)',
                          border: '1px solid rgba(244, 63, 94, 0.3)',
                          color: '#fb7185',
                          fontSize: '0.88rem',
                        }}
                      >
                        <strong>Execution Error:</strong> {runError}
                      </div>
                    )}

                    {/* Evaluated Case State (Authoritative Submission Evaluation) */}
                    {hasEvaluation && !isRunning && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {/* Status Banner */}
                        {(() => {
                          const statusDetails = getTestCaseStatusDetails(currentCase.status)
                          return (
                            <div
                              data-testid="testcase-status-banner"
                              style={{
                                padding: '10px 16px',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: statusDetails.bg,
                                border: `1px solid ${statusDetails.border}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                              }}
                            >
                              <div
                                data-testid="run-status-banner"
                                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                              >
                                <span style={{ fontWeight: 700, fontSize: '0.92rem', color: statusDetails.color }}>
                                  {statusDetails.title}
                                </span>
                                {currentCase.hidden && (
                                  <span
                                    style={{
                                      fontSize: '0.75rem',
                                      padding: '2px 8px',
                                      borderRadius: 'var(--radius-full)',
                                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                      color: 'var(--text-muted)',
                                    }}
                                  >
                                    Hidden
                                  </span>
                                )}
                              </div>
                              {currentCase.executionTimeMs != null && (
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                  Runtime: <strong style={{ color: 'var(--text-primary)' }}>{currentCase.executionTimeMs} ms</strong>
                                  {currentCase.memoryUsedKb != null && (
                                    <span> | Memory: <strong style={{ color: 'var(--text-primary)' }}>{currentCase.memoryUsedKb} KB</strong></span>
                                  )}
                                </div>
                              )}
                            </div>
                          )
                        })()}

                        {/* Error message or runtime diagnostics if any */}
                        {(currentCase.errorMessage || runResult?.errorMessage) && (
                          <div
                            data-testid="testcase-error"
                            style={{
                              padding: '10px 14px',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: 'rgba(244, 63, 94, 0.08)',
                              border: '1px solid rgba(244, 63, 94, 0.25)',
                              color: '#fb7185',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.85rem',
                              whiteSpace: 'pre-wrap',
                              wordBreak: 'break-all',
                            }}
                          >
                            <div data-testid="run-runtime-diagnostics">
                              <strong>Error:</strong> {currentCase.errorMessage || runResult?.errorMessage}
                            </div>
                          </div>
                        )}

                        {/* Compiler diagnostics if any */}
                        {runResult?.compilerOutput && (
                          <div>
                            <div style={{ fontSize: '0.78rem', color: '#fb7185', marginBottom: '4px' }}>Compiler Diagnostics:</div>
                            <pre
                              data-testid="run-compiler-diagnostics"
                              style={{
                                backgroundColor: 'rgba(244, 63, 94, 0.08)',
                                border: '1px solid rgba(244, 63, 94, 0.25)',
                                padding: '10px 14px',
                                borderRadius: 'var(--radius-sm)',
                                color: '#fb7185',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.85rem',
                                margin: 0,
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-all',
                              }}
                            >
                              {runResult.compilerOutput}
                            </pre>
                          </div>
                        )}

                        {/* Your Output */}
                        <div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>
                            Your Output:
                          </div>
                          <pre
                            data-testid="testcase-actual-output"
                            style={{
                              backgroundColor: '#161b22',
                              border: '1px solid var(--border-subtle)',
                              padding: '10px 14px',
                              borderRadius: 'var(--radius-sm)',
                              color: (currentCase.status === 'PASSED' || currentCase.status === 'ACCEPTED')
                                ? 'var(--accent-emerald, #34d399)'
                                : 'var(--accent-rose, #fb7185)',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.85rem',
                              margin: 0,
                              whiteSpace: 'pre-wrap',
                              wordBreak: 'break-all',
                            }}
                          >
                            <span data-testid="run-stdout">
                              {currentCase.actualOutput !== undefined && currentCase.actualOutput !== null
                                ? currentCase.actualOutput
                                : '<empty>'}
                            </span>
                          </pre>
                        </div>

                        {/* Expected Output */}
                        <div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>
                            <span style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}>Expected:</span>
                            Expected Output:
                          </div>
                          <pre
                            data-testid="testcase-expected-output"
                            style={{
                              backgroundColor: '#161b22',
                              border: '1px solid var(--border-subtle)',
                              padding: '10px 14px',
                              borderRadius: 'var(--radius-sm)',
                              color: currentCase.hidden ? 'var(--text-muted)' : 'var(--accent-emerald, #34d399)',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.85rem',
                              margin: 0,
                              whiteSpace: 'pre-wrap',
                              wordBreak: 'break-all',
                            }}
                          >
                            {currentCase.hidden
                              ? 'Hidden'
                              : (currentCase.expectedOutput !== undefined && currentCase.expectedOutput !== null
                                  ? currentCase.expectedOutput
                                  : '<empty>')}
                          </pre>
                        </div>
                      </div>
                    )}

                    {/* Run Result State (for Custom Input or Transient Runs) */}
                    {!hasEvaluation && runResult && !isRunning && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {/* Status Banner */}
                        {(() => {
                          const statusDetails = getRunStatusDetails(runResult.verdict || runResult.status)
                          return (
                            <div
                              data-testid="run-status-banner"
                              style={{
                                padding: '10px 16px',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: statusDetails.bg,
                                border: `1px solid ${statusDetails.border}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                              }}
                            >
                              <span style={{ fontWeight: 700, fontSize: '0.92rem', color: statusDetails.color }}>
                                {statusDetails.title}
                              </span>
                              {runResult.executionTimeMs != null && (
                                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                  Runtime: <strong style={{ color: 'var(--text-primary)' }}>{runResult.executionTimeMs} ms</strong>
                                  {runResult.memoryUsedKb != null && (
                                    <span> | Memory: <strong style={{ color: 'var(--text-primary)' }}>{runResult.memoryUsedKb} KB</strong></span>
                                  )}
                                </div>
                              )}
                            </div>
                          )
                        })()}

                        {/* Output & Diagnostics Section */}
                        {(() => {
                          const stdoutText = runResult.actualOutput !== undefined && runResult.actualOutput !== null
                            ? runResult.actualOutput
                            : (runResult.output !== undefined && runResult.output !== null ? runResult.output : runResult.stdout)
                          const compilerDiag = runResult.compilerOutput !== undefined && runResult.compilerOutput !== null
                            ? runResult.compilerOutput
                            : runResult.compilerDiagnostics
                          const runtimeDiag = runResult.errorMessage !== undefined && runResult.errorMessage !== null
                            ? runResult.errorMessage
                            : runResult.runtimeDiagnostics

                          const hasStdout = stdoutText !== undefined && stdoutText !== null && String(stdoutText).trim() !== ''
                          const hasCompiler = Boolean(compilerDiag && String(compilerDiag).trim() !== '')
                          const hasRuntime = Boolean(runtimeDiag && String(runtimeDiag).trim() !== '')

                          return (
                            <>
                              {hasStdout && (
                                <div>
                                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>Your Output:</div>
                                  <pre
                                    data-testid="run-stdout"
                                    style={{
                                      backgroundColor: '#161b22',
                                      border: '1px solid var(--border-subtle)',
                                      padding: '10px 14px',
                                      borderRadius: 'var(--radius-sm)',
                                      color: 'var(--text-primary)',
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '0.85rem',
                                      margin: 0,
                                      whiteSpace: 'pre-wrap',
                                      wordBreak: 'break-all',
                                    }}
                                  >
                                    {stdoutText}
                                  </pre>
                                </div>
                              )}

                              {hasCompiler && (
                                <div>
                                  <div style={{ fontSize: '0.78rem', color: '#fb7185', marginBottom: '4px' }}>Compiler Diagnostics:</div>
                                  <pre
                                    data-testid="run-compiler-diagnostics"
                                    style={{
                                      backgroundColor: 'rgba(244, 63, 94, 0.08)',
                                      border: '1px solid rgba(244, 63, 94, 0.25)',
                                      padding: '10px 14px',
                                      borderRadius: 'var(--radius-sm)',
                                      color: '#fb7185',
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '0.85rem',
                                      margin: 0,
                                      whiteSpace: 'pre-wrap',
                                      wordBreak: 'break-all',
                                    }}
                                  >
                                    {compilerDiag}
                                  </pre>
                                </div>
                              )}

                              {hasRuntime && (
                                <div>
                                  <div style={{ fontSize: '0.78rem', color: '#f87171', marginBottom: '4px' }}>Runtime Diagnostics:</div>
                                  <pre
                                    data-testid="run-runtime-diagnostics"
                                    style={{
                                      backgroundColor: 'rgba(239, 68, 68, 0.08)',
                                      border: '1px solid rgba(239, 68, 68, 0.25)',
                                      padding: '10px 14px',
                                      borderRadius: 'var(--radius-sm)',
                                      color: '#f87171',
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '0.85rem',
                                      margin: 0,
                                      whiteSpace: 'pre-wrap',
                                      wordBreak: 'break-all',
                                    }}
                                  >
                                    {runtimeDiag}
                                  </pre>
                                </div>
                              )}

                              {!hasStdout && !hasCompiler && !hasRuntime && (
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic', padding: '10px 0' }}>
                                  (Execution produced no standard output)
                                </div>
                              )}
                            </>
                          )
                        })()}
                      </div>
                    )}

                    {/* Idle State when no run or evaluation has happened yet */}
                    {!hasEvaluation && !isRunning && !runError && !runResult && (
                      <div
                        style={{
                          padding: '24px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-muted)',
                          fontSize: '0.85rem',
                          fontStyle: 'italic',
                          border: '1px dashed var(--border-subtle)',
                          borderRadius: 'var(--radius-sm)',
                        }}
                      >
                        Click &quot;Run Code&quot; to test your solution with the input above.
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* ================================================================= */
                /* SUBMISSION TAB: Existing Evaluation & Verdict                     */
                /* ================================================================= */
                <div>
                  {/* Initial Idle State */}
                  {!isEvaluating && !submissionResult && !evaluationError && (
                    <div
                      style={{
                        height: '100%',
                        minHeight: '180px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)',
                        textAlign: 'center',
                        gap: '10px',
                      }}
                    >
                      <span style={{ fontSize: '1.8rem' }}>⚡</span>
                      <p style={{ fontSize: '0.92rem' }}>
                        Click &quot;Submit Solution&quot; to evaluate your code against all test cases.
                      </p>
                    </div>
                  )}

                  {/* Evaluating State */}
                  {isEvaluating && (
                    <div
                      style={{
                        height: '100%',
                        minHeight: '180px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '14px',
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
                        Executing in Docker sandbox & evaluating test cases...
                      </p>
                    </div>
                  )}

                  {/* Evaluation Error Alert */}
                  {evaluationError && (
                    <div
                      role="alert"
                      style={{
                        padding: '16px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'rgba(244, 63, 94, 0.1)',
                        border: '1px solid rgba(244, 63, 94, 0.3)',
                        color: '#fb7185',
                        fontSize: '0.9rem',
                        marginBottom: '16px',
                      }}
                    >
                      <strong>Execution Error:</strong> {evaluationError}
                    </div>
                  )}

                  {/* Evaluation Verdict & Test Results */}
                  {submissionResult && (
                    <div>
                      {/* Verdict Banner */}
                      <div
                        style={{
                          padding: '16px 20px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: verdictBg,
                          border: `1px solid ${verdictBorder}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '20px',
                        }}
                      >
                        <div>
                          <h2
                            style={{
                              fontSize: '1.3rem',
                              fontWeight: 800,
                              color: verdictColor,
                              marginBottom: '4px',
                            }}
                          >
                            {verdictTitle}
                          </h2>
                          {submissionResult.passedTests != null && submissionResult.totalTests != null && (
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                              <strong>{submissionResult.passedTests} / {submissionResult.totalTests}</strong> test cases passed
                            </p>
                          )}
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          {submissionResult.executionTimeMs != null && (
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                              Execution Time: <strong style={{ color: 'var(--text-primary)' }}>{submissionResult.executionTimeMs} ms</strong>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Test Cases Results List */}
                      <TestResultList
                        testResults={submissionResult.testResults || submissionResult.testCases || []}
                        sampleTestCases={sampleTestCases}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
