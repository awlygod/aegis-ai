import { useEffect, useState } from 'react'
import ProposalSection from './ProposalSection'
import ProfileDrawer from './ProfileDrawer'

const SECTIONS = [
  {
    id: 1,
    title: 'Executive Summary',
    confidence: 92,
    stars: 5,
    needsInput: false,
    citation: 'Cap Statement.pdf',
    content:
      'GovPreneurs LLC is a certified HUBZone small business specializing in physical security, ' +
      'access control, and guard force management for federal installations. ' +
      'We bring 12 years of proven experience supporting GSA, DoD, and DHS facilities ' +
      'across the Southwest region. Our approach combines veteran-led management, ' +
      'ISO 9001-certified quality controls, and proprietary post-order management software ' +
      'to ensure mission-critical security operations at the Austin Federal Complex.',
  },
  {
    id: 2,
    title: 'Technical Approach',
    confidence: 85,
    stars: 4,
    needsInput: false,
    citation: 'SOW-Rev3.docx',
    content:
      'Our technical approach is structured around four pillars: (1) Personnel Selection & Vetting — ' +
      'all officers undergo enhanced background investigation and Tier 2 suitability review; ' +
      '(2) Post Operations — 24/7 post coverage with supervisor-to-officer ratio of 1:8; ' +
      '(3) Technology Integration — deployment of GuardTrax GPS tracking and digital post orders; ' +
      '(4) Quality Assurance — monthly unannounced inspections and quarterly performance reviews ' +
      'benchmarked against PWS Section 4 deliverables.',
  },
  {
    id: 3,
    title: 'Past Performance',
    confidence: 34,
    stars: 2,
    needsInput: true,
    citation: null,
    content: null,
  },
  {
    id: 4,
    title: 'Pricing Narrative',
    confidence: 78,
    stars: 4,
    needsInput: false,
    citation: 'Pricing-Model.xlsx',
    content:
      'Our fully-loaded bill rate of $28.47/hr for armed officers reflects competitive ' +
      'market analysis of the Austin, TX MSA labor pool. Base wages meet the Service Contract ' +
      'Act (SCA) Health & Welfare fringe rate of $4.98/hr. Overhead is set at 22% with G&A at 8%, ' +
      'yielding a net profit margin of 7.2% — consistent with industry benchmarks for ' +
      'federal security services contracts. All rates are held firm for the base period ' +
      'with CPI-W escalation applied to option years.',
  },
]

const READINESS = 87

export default function ProposalDocument({ onToolbarAction }) {
  const [barWidth, setBarWidth] = useState(0)
  const [profileBarWidth, setProfileBarWidth] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const needsInputCount = SECTIONS.filter((s) => s.needsInput).length

  useEffect(() => {
    const t = setTimeout(() => {
      setBarWidth(READINESS)
      setProfileBarWidth(60)
    }, 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <div className="proposal-panel">
      {/* Header Banner */}
      <div className="proposal-header">
        <div className="proposal-contract-label">Proposal for</div>
        <div className="proposal-contract-title">
          Security Services · Austin TX
        </div>
        <div className="proposal-contract-id">FA301525R0042</div>

        {/* Readiness Row */}
        <div className="readiness-row">
          <div>
            <div className="readiness-score">{READINESS}%</div>
            <div className="readiness-label">Ready to Submit</div>
          </div>
          <div style={{ flex: 1 }}>
            <div className="readiness-bar-wrap">
              <div
                className="readiness-bar-fill"
                style={{ width: `${barWidth}%` }}
              />
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '0.3rem',
              fontSize: '0.65rem',
              color: 'var(--text-muted)',
            }}>
              <span>{SECTIONS.filter(s => !s.needsInput).length} of {SECTIONS.length} sections complete</span>
              <span style={{ color: 'var(--text-muted)' }}>+13% to unlock submission</span>
            </div>
          </div>
        </div>

        {/* Profile Strength Bar */}
        <button
          className="profile-strength-btn"
          onClick={() => setDrawerOpen(true)}
          title="Click to strengthen your profile"
        >
          <span className="profile-strength-label">Profile Strength</span>
          <div className="profile-strength-track">
            <div
              className="profile-strength-fill"
              style={{ width: `${profileBarWidth}%` }}
            />
          </div>
          <span className="profile-strength-pct">60%</span>
          <span className="profile-strength-arrow">›</span>
        </button>

        {/* Warning Banner */}
        {needsInputCount > 0 && (
          <div className="warning-banner">
            <span>
              <strong>{needsInputCount} Section{needsInputCount !== 1 ? 's' : ''} Need{needsInputCount === 1 ? 's' : ''} Your Input</strong>
              {' '}— Use the Chat panel to fill in missing details
            </span>
          </div>
        )}
      </div>

      {/* Sections */}
      <div className="proposal-body">
        {SECTIONS.map((section) => (
          <ProposalSection
            key={section.id}
            number={section.id}
            title={section.title}
            confidence={section.confidence}
            stars={section.stars}
            content={section.content}
            needsInput={section.needsInput}
            citation={section.citation}
            onToolbarAction={onToolbarAction}
          />
        ))}

        {/* Footer hint */}
        <div style={{
          textAlign: 'center',
          padding: '0.75rem',
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          borderTop: '1px solid var(--border)',
          marginTop: '0.25rem',
        }}>
          Hover any section to access editing tools · Auto-saved every 30 seconds
        </div>
      </div>
    </div>

      <ProfileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}
