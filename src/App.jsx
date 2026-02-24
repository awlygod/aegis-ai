import { useState } from 'react'
import './App.css'
import TopNav from './components/TopNav'
import ProposalDocument from './components/ProposalDocument'
import AIChatPanel from './components/AIChatPanel'

const READINESS = 87

function App() {
  const [pendingChatMessage, setPendingChatMessage] = useState(null)

  const handleToolbarAction = (action, sectionTitle) => {
    setPendingChatMessage(`${action} "${sectionTitle}"`)
  }

  return (
    <div className="app-shell">
      <TopNav readiness={READINESS} />
      <div className="split-screen">
        <ProposalDocument onToolbarAction={handleToolbarAction} />
        <AIChatPanel
          pendingMessage={pendingChatMessage}
          onPendingMessageHandled={() => setPendingChatMessage(null)}
        />
      </div>
    </div>
  )
}

export default App
