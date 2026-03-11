import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import LanguageCard from '../components/LanguageCard.jsx';
import languages from '../data/languages.json';

export default function LanguagesPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filtered = languages.filter(l => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase()) || l.tagline.toLowerCase().includes(search.toLowerCase());
    const matchLevel = filter === 'All' || l.level === filter;
    return matchSearch && matchLevel;
  });

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ margin: '0 0 0.5rem', fontSize: '2rem', fontWeight: 900 }}>
          All Programming Languages
        </h1>
        <p style={{ margin: '0 0 1.5rem', color: 'var(--color-text-muted)' }}>
          Choose a language to explore topics, examples, quizzes, and more.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search languages..." />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {levels.map(lv => (
              <button
                key={lv}
                onClick={() => setFilter(lv)}
                style={{
                  padding: '0.4rem 0.875rem',
                  border: '1.5px solid',
                  borderColor: filter === lv ? 'var(--color-brand-400)' : 'var(--color-border)',
                  borderRadius: 99,
                  background: filter === lv ? 'var(--color-brand-50)' : 'var(--color-surface)',
                  color: filter === lv ? 'var(--color-brand-600)' : 'var(--color-text-muted)',
                  cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
                  transition: 'all 0.2s', fontFamily: 'var(--font-sans)'
                }}
              >{lv}</button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</div>
          <p>No languages match your search.</p>
        </div>
      ) : (
        <div className="stagger" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
          {filtered.map(lang => <LanguageCard key={lang.id} language={lang} />)}
        </div>
      )}
    </div>
  );
}
