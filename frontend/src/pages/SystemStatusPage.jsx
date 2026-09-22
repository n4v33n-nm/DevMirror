import React, { useState, useEffect } from 'react'
import apiClient from '../api/client'
import StatusIndicator from '../components/StatusIndicator'

export default function SystemStatusPage() {
  const [healthData, setHealthData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [responseTime, setResponseTime] = useState(null)

  const fetchHealth = async () => {
    setLoading(true)
    setError(null)
    const startTime = performance.now()

    try {
      const response = await apiClient.get('/health')
      const duration = Math.round(performance.now() - startTime)
      setResponseTime(duration)
      setHealthData(response.data?.data || null)
    } catch (err) {
      console.error('Failed to reach backend /health endpoint:', err)
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to connect to Spring Boot backend on http://localhost:8080.'
      )
      setHealthData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHealth()
  }, [])

  return (
    <div style={{ padding: '60px 0 80px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Header */}
        <div style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '8px' }}>
                System <span className="gradient-text">Diagnostics</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)' }}>
                Live connectivity and health telemetry verification between React and Spring Boot.
              </p>
            </div>
            <div>
              <button
                onClick={fetchHealth}
                disabled={loading}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <span>🔄</span> {loading ? 'Checking...' : 'Refresh Status'}
              </button>
            </div>
          </div>
        </div>

        {/* Status Card */}
        <div className="glass-panel" style={{ padding: '36px', marginBottom: '32px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-subtle)',
              paddingBottom: '24px',
              marginBottom: '24px',
            }}
          >
            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Backend REST Service
              </span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '4px' }}>
                Spring Boot API Gateway
              </h2>
            </div>
            <div>
              <StatusIndicator
                status={loading ? 'PENDING' : error ? 'DOWN' : healthData?.status || 'UP'}
                label={loading ? 'Probing...' : error ? 'Unreachable' : 'Operational'}
              />
            </div>
          </div>

          {loading && (
            <div style={{ padding: '30px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Probing <code>GET /api/v1/health</code> via Axios...
            </div>
          )}

          {!loading && error && (
            <div
              style={{
                backgroundColor: 'rgba(244, 63, 94, 0.1)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                borderRadius: 'var(--radius-sm)',
                padding: '20px',
                color: '#fecdd3',
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>⚠️</span> Backend Service Unreachable
              </div>
              <p style={{ fontSize: '0.92rem', marginBottom: '12px' }}>{error}</p>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                To start the backend, open a terminal in <code>backend/</code> and run:
                <pre
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    marginTop: '8px',
                    fontFamily: 'var(--font-mono)',
                    color: '#a5b4fc',
                  }}
                >
                  mvn spring-boot:run
                </pre>
              </div>
            </div>
          )}

          {!loading && healthData && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>SERVICE NAME</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                  {healthData.serviceName}
                </div>
              </div>

              <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>VERSION</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                  {healthData.version}
                </div>
              </div>

              <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ENVIRONMENT</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, textTransform: 'capitalize', marginTop: '4px' }}>
                  {healthData.environment}
                </div>
              </div>

              <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LATENCY</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#34d399', marginTop: '4px' }}>
                  {responseTime ? `${responseTime} ms` : 'N/A'}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Integration Details */}
        <div
          style={{
            padding: '24px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
            ℹ️ Communication Flow
          </div>
          React Axios Client (<code>/api/v1/health</code>) ➔ Vite Dev Proxy (<code>:5173</code>) ➔ Spring Boot Controller (<code>:8080</code>) ➔ HealthService ➔ JSON Response Envelope.
        </div>
      </div>
    </div>
  )
}
