import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import ProgressTracker from '../components/ProgressTracker.jsx';
import languages from '../data/languages.json';

// Dynamic import of language data
const langData = {
  python: () => import('../data/python.json'),
  javascript: () => import('../data/javascript.json'),
  java: () => import('../data/java.json'),
  c: () => import('../data/c.json'),
  cpp: () => import('../data/cpp.json'),
};

import { useEffect, useRef } from 'react';

function useLangData(langId) {
  const [data, setData] = useState(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (!langId || !langData[langId]) return;
    loaded.current = false;
    setData(null);
    langData[langId]().then(m => {
      setData(m.default || m);
      loaded.current = true;
    });
  }, [langId]);

  return data;
}

export default function LanguagePage() {
  const { langId } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const meta = languages.find(l => l.id === langId);
  const data = useLangData(langId);

  if (!meta) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 1.5rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😕</div>
        <h2>Language Not Found</h2>
        <Link to="/" className="btn-primary">→ Go Home</Link>
      </div>
    );
  }

  const topics = data?.topics || [];
  const filtered = topics.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '0 1.5rem 4rem' }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(160deg, ${meta.accent}80, white)`,
        padding: '2.5rem 0',
        marginBottom: '2.5rem',
        borderBottom: '1px solid var(--color-border)'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            <Link to="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</Link>
            {' / '}
            <Link to="/languages" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Languages</Link>
            {' / '}
            <span style={{ color: 'var(--color-text)' }}>{meta.name}</span>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: meta.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', flexShrink: 0
            }}>
              {meta.icon}
            </div>
            <div>
              <h1 style={{ margin: '0 0 0.25rem', fontSize: '2rem', fontWeight: 900 }}>
                {meta.name} Programming
              </h1>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                {meta.tagline}
              </p>
            </div>
          </div>

          {/* Search */}
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={`Search topics in ${meta.name}...`}
          />
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Topics grid */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {!data ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{
                  width: 220, height: 120, borderRadius: 16,
                  background: 'var(--color-surface-3)',
                  animation: 'pulse 1.5s ease infinite'
                }} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
              <p>No topics match "<strong>{search}</strong>"</p>
            </div>
          ) : (
            <div className="stagger" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {filtered.map((topic, idx) => (
                <div
                  key={topic.id}
                  className="card"
                  style={{ padding: '1.25rem', width: 220, cursor: 'pointer', flexShrink: 0 }}
                  onClick={() => navigate(`/language/${langId}/${topic.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && navigate(`/language/${langId}/${topic.id}`)}
                  id={`topic-card-${topic.id}`}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: meta.accent,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.85rem', fontWeight: 700, color: meta.color,
                    marginBottom: '0.75rem'
                  }}>
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem', fontWeight: 700 }}>{topic.title}</h3>
                  <p style={{
                    margin: 0, fontSize: '0.78rem', color: 'var(--color-text-muted)',
                    lineHeight: 1.4, display: '-webkit-box',
                    WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                  }}>{topic.description}</p>
                  <div style={{
                    marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--color-brand-600)', fontWeight: 600
                  }}>
                    Learn →
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar - Progress Tracker */}
        {data && topics.length > 0 && (
          <div style={{ width: 260, flexShrink: 0 }}>
            <ProgressTracker languageId={langId} topics={topics} />
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
