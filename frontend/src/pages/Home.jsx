import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LanguageCard from '../components/LanguageCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import languages from '../data/languages.json';

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = languages.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.tagline.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-gradient" style={{ padding: '5rem 1.5rem 4rem', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          {/* Badge */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="badge" style={{
              background: 'var(--color-brand-50)', color: 'var(--color-brand-600)',
              border: '1px solid var(--color-brand-200)', fontSize: '0.75rem', padding: '0.4rem 1rem'
            }}>
              🚀 5 Programming Languages · Free · No Sign-up
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.25rem)',
            fontWeight: 900, lineHeight: 1.15,
            margin: '0 0 1rem', letterSpacing: '-0.02em'
          }}>
            Learn Programming Languages{' '}
            <span className="gradient-text">in One Place</span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'var(--color-text-muted)',
            margin: '0 0 2.5rem', lineHeight: 1.7
          }}>
            Explore tutorials for C, C++, Java, Python and JavaScript.
            <br />Simple explanations with practical examples.
          </p>

          {/* Search bar */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <div style={{ width: '100%', maxWidth: 440 }}>
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search a programming language..."
              />
            </div>
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => document.getElementById('languages-section').scrollIntoView({ behavior: 'smooth' })}>
              Start Learning →
            </button>
            <button className="btn-secondary" onClick={() => navigate('/chatbot')}>
              🤖 Ask AI Assistant
            </button>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        padding: '1.25rem 1.5rem'
      }}>
        <div style={{
          maxWidth: 1100, margin: '0 auto',
          display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap'
        }}>
          {[
            { label: 'Languages', value: '5' },
            { label: 'Topics', value: '38+' },
            { label: 'Code Examples', value: '100+' },
            { label: 'Quiz Questions', value: '114+' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-brand-600)' }}>{stat.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Languages Section */}
      <section id="languages-section" style={{ padding: '4rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0 0 0.5rem' }}>
            Choose a Language
          </h2>
          <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
            Click a language card to explore its topics, examples, and quizzes.
          </p>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
            <p>No languages found for "<strong>{search}</strong>"</p>
          </div>
        ) : (
          <div className="stagger" style={{
            display: 'flex', flexWrap: 'wrap', gap: '1.25rem'
          }}>
            {filtered.map(lang => (
              <LanguageCard key={lang.id} language={lang} />
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section style={{
        background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)',
        padding: '4rem 1.5rem'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0 0 0.5rem', textAlign: 'center' }}>
            Everything You Need to Learn
          </h2>
          <p style={{ color: 'var(--color-text-muted)', margin: '0 0 3rem', textAlign: 'center' }}>
            Built-in tools to make learning effective and engaging.
          </p>

          <div className="stagger" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
            {[
              { icon: '📖', title: 'Clear Explanations', desc: 'Concise, beginner-friendly topic explanations with real-world context.' },
              { icon: '💻', title: 'Code Playground', desc: 'Edit and run code directly in the browser with syntax highlighting.' },
              { icon: '🧠', title: 'Interactive Quizzes', desc: 'Test your knowledge after each topic with instant feedback.' },
              { icon: '📊', title: 'Progress Tracking', desc: 'Mark topics as complete and track your learning journey.' },
              { icon: '🤖', title: 'AI Chatbot', desc: 'Ask programming questions and get clear explanations instantly.' },
              { icon: '🔍', title: 'Smart Search', desc: 'Quickly find languages and topics with real-time filtering.' },
            ].map(f => (
              <div key={f.title} className="card" style={{ padding: '1.5rem', width: 280, flexShrink: 0 }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{f.icon}</div>
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: 700 }}>{f.title}</h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Chatbot */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          background: 'linear-gradient(135deg, #eff6ff, #faf5ff)',
          border: '1px solid var(--color-brand-200)',
          borderRadius: 20, padding: '2.5rem'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🤖</div>
          <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.5rem', fontWeight: 800 }}>
            Have a Programming Question?
          </h2>
          <p style={{ margin: '0 0 1.5rem', color: 'var(--color-text-muted)' }}>
            Our AI programming assistant can explain concepts, find errors, and answer your coding questions.
          </p>
          <button className="btn-primary" onClick={() => navigate('/chatbot')}>
            Open AI Chatbot
          </button>
        </div>
      </section>
    </div>
  );
}
