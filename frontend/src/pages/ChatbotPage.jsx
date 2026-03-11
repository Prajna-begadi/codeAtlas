import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const SUGGESTIONS = [
  'Explain Python loops with an example',
  'What is the difference between C and C++?',
  'How do Java classes work?',
  'What are JavaScript arrow functions?',
  'Explain pointers in C',
  'What is OOP in programming?',
  'How does a Python dictionary work?',
  'What is recursion?',
];

function TypingDots() {
  return (
    <div className="typing-dots" style={{ padding: '0.5rem 0' }}>
      <span /><span /><span />
    </div>
  );
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: '👋 Hi! I\'m your Programming Assistant. Ask me anything about programming — concepts, syntax, differences between languages, or code examples. I\'m here to help!'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const msg = text.trim();
    if (!msg || loading) return;

    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('/api/chatbot', { message: msg });
      setMessages(prev => [...prev, { role: 'bot', text: res.data.reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'bot',
        text: '⚠️ I couldn\'t connect to the AI backend. Make sure the backend server is running on port 3001. In the meantime, here\'s a tip: you can find great programming resources at MDN Web Docs, Python.org, or GeeksForGeeks!'
      }]);
    }

    setLoading(false);
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div style={{ maxWidth: 780, margin: '0 auto', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 60px)' }}>
      {/* Header */}
      <div style={{ marginBottom: '1.5rem', flexShrink: 0 }}>
        <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.75rem', fontWeight: 900 }}>
          🤖 Programming <span className="gradient-text">Assistant</span>
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          Ask anything about programming — concepts, syntax, examples, and more.
        </p>
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div style={{ marginBottom: '1.25rem', flexShrink: 0 }}>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Try asking:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {SUGGESTIONS.map(s => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                style={{
                  padding: '0.4rem 0.875rem',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 99, background: 'var(--color-surface)',
                  cursor: 'pointer', fontSize: '0.78rem', fontWeight: 500,
                  color: 'var(--color-text-muted)',
                  transition: 'all 0.2s ease',
                  fontFamily: 'var(--font-sans)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--color-brand-400)';
                  e.currentTarget.style.color = 'var(--color-brand-600)';
                  e.currentTarget.style.background = 'var(--color-brand-50)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.color = 'var(--color-text-muted)';
                  e.currentTarget.style.background = 'var(--color-surface)';
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat window */}
      <div style={{
        flex: 1, overflowY: 'auto',
        background: 'var(--color-surface)', borderRadius: 16,
        border: '1px solid var(--color-border)',
        padding: '1.5rem',
        display: 'flex', flexDirection: 'column', gap: '1rem',
        minHeight: 0
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            animation: 'fadeInUp 0.3s ease'
          }}>
            {msg.role === 'bot' && (
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.9rem', flexShrink: 0, marginRight: '0.75rem', marginTop: '2px'
              }}>🤖</div>
            )}
            <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}>
              <pre style={{
                margin: 0, fontFamily: 'var(--font-sans)', whiteSpace: 'pre-wrap',
                fontSize: '0.9rem', lineHeight: 1.6
              }}>
                {msg.text}
              </pre>
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.9rem', flexShrink: 0
            }}>🤖</div>
            <div className="chat-bubble-bot">
              <TypingDots />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} style={{
        marginTop: '1rem', display: 'flex', gap: '0.75rem', flexShrink: 0
      }}>
        <input
          ref={inputRef}
          type="text"
          id="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask a programming question..."
          style={{
            flex: 1, padding: '0.875rem 1.25rem',
            border: '1.5px solid var(--color-border)',
            borderRadius: 12, fontSize: '0.9rem',
            fontFamily: 'var(--font-sans)',
            background: 'var(--color-surface)',
            color: 'var(--color-text)',
            outline: 'none', transition: 'border-color 0.2s'
          }}
          onFocus={e => e.target.style.borderColor = 'var(--color-brand-400)'}
          onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          disabled={loading}
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={loading || !input.trim()}
          id="chat-send-btn"
          style={{ flexShrink: 0 }}
        >
          {loading ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}>
              <path d="M21 12a9 9 0 11-6.219-8.56" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
          Send
        </button>
      </form>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
