import { useState, useEffect } from 'react'

const TOOLBAR_ACTIONS = [
  { label: 'Refine' },
  { label: 'Expand' },
  { label: 'Rewrite' },
  { label: 'Chat', type: 'chat' },
]

function Stars({ value, max = 5 }) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i++
      setAnimated(i)
      if (i >= value) clearInterval(interval)
    }, 120)
    return () => clearInterval(interval)
  }, [value])

  return (
    <div className="confidence-stars" title={`${value}/${max} confidence`}>
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`star ${i < animated ? 'star-filled' : 'star-empty'}`}
          style={{
            transform: i < animated ? 'scale(1)' : 'scale(0.8)',
            transition: `transform 0.15s ease ${i * 0.08}s`,
          }}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function ProposalSection({
  number,
  title,
  confidence,
  stars,
  content,
  needsInput = false,
  citation,
  onToolbarAction,
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="section-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header */}
      <div className="section-card-header">
        <div className="section-left">
          <span className="section-number">0{number}</span>
          <span className="section-title">{title}</span>
          {needsInput && (
            <span className="badge-needs-input">
              Needs Input
            </span>
          )}
        </div>
        <div className="section-right">
          <Stars value={stars} />
          <span className="confidence-pct">{confidence}%</span>
          {citation && (
            <span className="source-badge" title={`Source: ${citation}`}>
              {citation}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      {needsInput ? (
        <div className="section-needs-input-body">
          This section requires your input — use the Chat button below
        </div>
      ) : (
        <div className="section-body">
          {content}
        </div>
      )}

      {/* Hover Toolbar */}
      <div className="hover-toolbar">
        {TOOLBAR_ACTIONS.map(({ label, type }) => (
          <button
            key={label}
            className={`toolbar-btn${type === 'chat' ? ' chat' : ''}`}
            onClick={() => onToolbarAction && onToolbarAction(label, title)}
          >
            {label}
          </button>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <div style={{
            height: 4,
            background: 'var(--surface-4)',
            borderRadius: 99,
            width: 60,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${confidence}%`,
              background: 'var(--accent)',
              borderRadius: 99,
              transition: 'width 0.6s ease',
            }} />
          </div>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', minWidth: 28 }}>
            {confidence}%
          </span>
        </div>
      </div>
    </div>
  )
}
