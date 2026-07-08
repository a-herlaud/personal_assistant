import { useState } from 'react'
import { ArrowUpRight, Bot, CircleSlash2, Cpu, Sparkles, SquarePen, Wand2 } from 'lucide-react'

const conversation = [
  {
    id: 1,
    role: 'assistant',
    name: 'Polo',
    content:
      'Hello how can I help you ?',
    time: '09:12',
  },
]

const shortcuts = [
  'News Agent',
]

const activity = [
  { label: 'Memory', value: 'Local notes enabled' },
  { label: 'Tools', value: 'Backend proxy ready' },
  { label: 'Mode', value: 'Single-page chat UI' },
]

function App() {
  const [messages, setMessages] = useState(conversation)
  const [messageText, setMessageText] = useState('')
  const [healthStatus, setHealthStatus] = useState('idle')
  const [isSending, setIsSending] = useState(false)

  const handleSend = async () => {
    if (isSending) {
      return
    }

    const trimmedMessage = messageText.trim()

    if (trimmedMessage) {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: Date.now(),
          role: 'user',
          name: 'You',
          content: trimmedMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    }

    setIsSending(true)
    setHealthStatus('loading')

    try {
      const response = await fetch("http://localhost/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: trimmedMessage
        }),
      });

      if (!response.ok) {
        throw new Error(`Health check failed with status ${response.status}`)
      }

      const data = await response.json()
      const backendMessage = `Backend response: status=${data.status}, response=${data.response}`

      setHealthStatus('online')
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: Date.now() + 1,
          role: 'assistant',
          name: 'Backend',
          content: backendMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } catch (error) {
      const backendError = `Backend request failed: ${error instanceof Error ? error.message : 'Unknown error'}`

      setHealthStatus('error')
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: Date.now() + 1,
          role: 'assistant',
          name: 'Backend',
          content: backendError,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } finally {
      setIsSending(false)
      setMessageText('')
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="eyebrow">Polo AI</p>
            <h1>Private assistant</h1>
          </div>
        </div>

        <section className="panel panel-soft">
          <div className="panel-heading">
            <span>Workspace</span>
            <SquarePen size={16} />
          </div>
          <button className="primary-action">
            New chat
            <ArrowUpRight size={16} />
          </button>
          <p className="support-text">
            A focused interface for planning, writing, and coordinating agent actions.
          </p>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <span>Status</span>
            <Cpu size={16} />
          </div>
          <ul className="status-list">
            {activity.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </li>
            ))}
          </ul>
        </section>
      </aside>

      <section className="chat-panel">
        <header className="chat-header">
          <div>
            <p className="eyebrow">Conversation</p>
            <h2>Solo chat workspace</h2>
          </div>
          <div className="badge">
            <Bot size={14} />
            {healthStatus === 'loading'
              ? 'Checking'
              : healthStatus === 'online'
                ? 'Online'
                : healthStatus === 'error'
                  ? 'Offline'
                  : 'Ready'}
          </div>
        </header>

        <section className="intro-card">
          <div>
            <p className="eyebrow">Assistant profile</p>
            <h3>Built like ChatGPT, tuned for your local project</h3>
            <p>
              This page is a clean foundation for prompt-driven workflows, agent routing, and future API integration.
            </p>
          </div>
          <div className="intro-chip">
            <Wand2 size={16} />
            Modular components
          </div>
        </section>

        <section className="messages" aria-label="Chat conversation">
          {messages.map((message) => (
            <article key={message.id} className={`message message-${message.role}`}>
              <div className="message-avatar">{message.role === 'assistant' ? 'P' : 'Y'}</div>
              <div className="message-body">
                <div className="message-meta">
                  <strong>{message.name}</strong>
                  <span>{message.time}</span>
                </div>
                <p>{message.content}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="shortcut-row" aria-label="Suggested prompts">
          {shortcuts.map((item) => (
            <button key={item} className="shortcut-chip" type="button">
              {item}
            </button>
          ))}
        </section>

        <footer className="composer">
          <button className="ghost-button" type="button" aria-label="Stop generation">
            <CircleSlash2 size={16} />
          </button>
          <textarea
            rows="1"
            placeholder="Message Polo AI..."
            aria-label="Chat input"
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
          />
          <button className="send-button" type="button" onClick={handleSend} disabled={isSending}>
            {isSending ? 'Sending...' : 'Send'}
          </button>
        </footer>
      </section>
    </main>
  )
}

export default App
