import { useEffect, useRef } from 'react'

const UPLOADED = [
  'Capability Statement',
  'Past Performance',
  'Certifications',
  'Pricing Rate Sheet',
]

const MISSING = [
  'Key Personnel Resumes',
  'Subcontractor Agreements',
  'Client Testimonial Letters',
  'Relevant Licenses',
]

const PROFILE_STRENGTH = 60

export default function ProfileDrawer({ open, onClose }) {
  const drawerRef = useRef(null)

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="drawer-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={`profile-drawer${open ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Strengthen Your Profile"
      >
        {/* Header */}
        <div className="drawer-header">
          <div>
            <div className="drawer-title">Strengthen Your Profile</div>
            <div className="drawer-subtitle">
              Upload missing documents to improve your proposal score
            </div>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {/* Progress summary */}
        <div className="drawer-progress-bar-wrap">
          <div className="drawer-progress-row">
            <span className="drawer-progress-label">Profile Strength</span>
            <span className="drawer-progress-pct">{PROFILE_STRENGTH}%</span>
          </div>
          <div className="drawer-track">
            <div
              className="drawer-fill"
              style={{ width: `${PROFILE_STRENGTH}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="drawer-body">
          <div className="drawer-columns">
            {/* Left — Uploaded */}
            <div>
              <div className="drawer-col-title">Uploaded</div>
              {UPLOADED.map((name) => (
                <div key={name} className="doc-item uploaded">
                  <div className="doc-item-dot uploaded" />
                  <span className="doc-item-name">{name}</span>
                  <span className="doc-item-tag">Done</span>
                </div>
              ))}
            </div>

            {/* Right — Missing */}
            <div>
              <div className="drawer-col-title">Missing</div>
              {MISSING.map((name) => (
                <div key={name} className="doc-item">
                  <div className="doc-item-dot" />
                  <span className="doc-item-name">{name}</span>
                  <button className="upload-btn">Upload</button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insight */}
          <div className="ai-insight-box">
            <div className="ai-insight-label">AI Insight</div>
            Uploading Key Personnel Resumes could increase your proposal score
            from <strong style={{ color: '#86efac' }}>87% to 94%</strong> and
            significantly strengthen your Technical Approach section.
          </div>
        </div>

        {/* Footer CTA */}
        <div className="drawer-footer">
          <button className="drawer-cta">
            Upload Missing Documents
          </button>
        </div>
      </div>
    </>
  )
}
