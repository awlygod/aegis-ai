import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'ai',
    text: "I've drafted your proposal based on your capability statement and the solicitation FA301525R0042. The Executive Summary and Technical Approach look strong.",
    time: '9:41 AM',
  },
  {
    id: 2,
    role: 'ai',
    text: "Section 3 (Past Performance) needs your input before we can submit. Can you provide 2–3 examples of similar security contracts you've completed in the last 3 years? Include the agency name, contract value, and a brief description.",
    time: '9:41 AM',
  },
  {
    id: 3,
    role: 'user',
    text: "We had a contract with GSA at the Earle Cabell Federal Building in Dallas — 3 years, about $2.1M total.",
    time: '9:43 AM',
  },
  {
    id: 4,
    role: 'ai',
    text: "Great! That's a strong reference. I've added it to Section 3. Do you have any additional examples — ideally one with DoD or DHS to strengthen the past performance narrative?",
    time: '9:43 AM',
  },
]

const HISTORY_LOG = [
  { id: 1, label: 'Executive Summary refined', time: '2 mins ago' },
  { id: 2, label: 'Pricing Narrative expanded', time: '8 mins ago' },
  { id: 3, label: 'Technical Approach — source cited', time: '14 mins ago' },
]

const AI_SUGGESTIONS = [
  'Refine Executive Summary',
  'Add past performance example',
  'Strengthen pricing narrative',
  'Check compliance with PWS',
]

function TypingIndicator() {
  return (
    <div className="message-row">
      <div className="message-avatar ai">AI</div>
      <div className="thinking-bubble">
        <div className="thinking-dot" />
        <div className="thinking-dot" />
        <div className="thinking-dot" />
      </div>
    </div>
  )
}

export default function AIChatPanel({ pendingMessage, onPendingMessageHandled }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  let nextId = useRef(INITIAL_MESSAGES.length + 1)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(scrollToBottom, [messages, isTyping])

  // Handle messages triggered from the proposal toolbar
  useEffect(() => {
    if (pendingMessage) {
      handleSend(pendingMessage)
      onPendingMessageHandled?.()
    }
  }, [pendingMessage])

  const getAIReply = (userMsg) => {
    const lower = userMsg.toLowerCase()
    if (lower.includes('refine') && lower.includes('executive'))
      return "Sure! I've refined the Executive Summary to better highlight your HUBZone status and Southwest region experience. The opening paragraph now leads with your key differentiators. Review Section 1 on the left."
    if (lower.includes('expand') && lower.includes('technical'))
      return "I've expanded the Technical Approach to include more detail on your post-order management software and supervisor ratios. Section 2 has been updated — take a look!"
    if (lower.includes('rewrite') && lower.includes('pricing'))
      return "Rewriting the Pricing Narrative now... I'll make sure to emphasize your SCA compliance and clearly explain the CPI-W escalation structure for option years."
    if (lower.includes('past performance') || lower.includes('section 3'))
      return "For Section 3, I need 2–3 performance examples. For each one, please share: (1) Agency name & location, (2) Contract value & period, (3) Scope of work, and (4) A point of contact if available."
    if (lower.includes('chat') && lower.includes('past'))
      return "I'm ready to help with Past Performance! Share any relevant contracts — even ones that aren't perfect matches. I'll help frame them in the best light for this solicitation."
    return "Got it! I'm analyzing your request and will update the relevant section shortly. Is there anything specific you'd like me to focus on?"
  }

  const handleSend = (overrideText) => {
    const text = (overrideText || input).trim()
    if (!text) return

    const userMsg = {
      id: nextId.current++,
      role: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const aiReply = {
        id: nextId.current++,
        role: 'ai',
        text: getAIReply(text),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages((prev) => [...prev, aiReply])
    }, 1400 + Math.random() * 600)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="chat-panel">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="ai-avatar">AI</div>
          <div>
            <div className="chat-title">AI Proposal Assistant</div>
            <div className="ai-status">
              <div className="status-dot" />
              Active
            </div>
          </div>
        </div>
        <button
          className="btn btn-ghost"
          style={{ padding: '0.25rem 0.625rem', fontSize: '0.72rem' }}
        >
          Clear Chat
        </button>
      </div>

      {/* Quick Suggestions */}
      <div style={{
        display: 'flex',
        gap: '0.375rem',
        padding: '0.625rem 1.25rem',
        borderBottom: '1px solid var(--border-subtle)',
        overflowX: 'auto',
        flexShrink: 0,
      }}>
        {AI_SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => handleSend(s)}
            style={{
              background: 'var(--surface-3)',
              border: '1px solid var(--border)',
              borderRadius: '20px',
              padding: '0.2rem 0.625rem',
              fontSize: '0.7rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--surface-4)'
              e.target.style.color = 'var(--text-primary)'
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'var(--surface-3)'
              e.target.style.color = 'var(--text-secondary)'
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-row ${msg.role === 'user' ? 'user' : ''}`}>
            <div className={`message-avatar ${msg.role === 'ai' ? 'ai' : 'user-av'}`}>
              {msg.role === 'ai' ? 'AI' : 'You'}
            </div>
            <div>
              <div className={`message-bubble ${msg.role}`}>{msg.text}</div>
              <div className="message-time">{msg.time}</div>
            </div>
          </div>
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-area">
        <div className="chat-input-box">
          <input
            ref={inputRef}
            className="chat-input-field"
            placeholder="Ask me to refine anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim()}
            style={{ opacity: input.trim() ? 1 : 0.4 }}
          >
            ↑
          </button>
        </div>
        <div style={{
          marginTop: '0.4rem',
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          textAlign: 'center',
        }}>
          Press Enter to send · Shift+Enter for new line
        </div>
      </div>

      {/* Change History Log */}
      <div className="history-log">
        <div className="history-log-title">Change History</div>
        {HISTORY_LOG.map((item) => (
          <div key={item.id} className="history-item">
            <span className="history-check">—</span>
            <span>{item.label}</span>
            <span className="history-time">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
