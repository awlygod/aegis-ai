import { useState } from 'react'

export default function TopNav({ readiness }) {
  const [saving, setSaving] = useState(false)

  const handleSave = () => {
    setSaving(true)
    setTimeout(() => setSaving(false), 1500)
  }

  const isReady = readiness >= 100

  return (
    <nav className="top-nav">
      <div className="nav-logo">
        <div className="nav-logo-icon">G</div>
        <span className="nav-logo-text">GovPreneurs</span>
        <span className="nav-badge">BETA</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Security Services · Austin TX
        </span>
        <span style={{
          width: 4, height: 4, borderRadius: '50%',
          background: 'var(--text-muted)', display: 'inline-block'
        }} />
        <span style={{
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          fontFamily: 'monospace',
        }}>
          FA301525R0042
        </span>
      </div>

      <div className="nav-actions">
        <button className="btn btn-ghost" onClick={handleSave}>
          {saving ? 'Saved' : 'Save Draft'}
        </button>

        <button className="btn btn-ghost">
          Export as PDF
        </button>

        <button
          className={`btn ${isReady ? 'btn-green' : 'btn-disabled'}`}
          disabled={!isReady}
          title={isReady ? 'Submit your proposal' : `Complete all sections before submitting (${readiness}% ready)`}
        >
          Submit Proposal
          {!isReady && (
            <span style={{
              fontSize: '0.65rem',
              background: 'rgba(255,255,255,0.08)',
              padding: '1px 5px',
              borderRadius: '3px',
              marginLeft: '4px',
            }}>
              {readiness}%
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}
