import { useState, useEffect } from 'react';

export default function ProgressTracker({ languageId, topics }) {
  const storageKey = `codeatlas_progress_${languageId}`;

  const [completed, setCompleted] = useState(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  const toggle = (topicId) => {
    setCompleted(prev =>
      prev.includes(topicId)
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  const percent = topics.length > 0
    ? Math.round((completed.length / topics.length) * 100)
    : 0;

  return (
    <div className="card" style={{ padding: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>📊</span> Your Progress
        </h3>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-brand-600)' }}>
          {completed.length} / {topics.length} topics
        </span>
      </div>

      {/* Progress bar */}
      <div className="progress-bar-track" style={{ marginBottom: '1.25rem' }}>
        <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
      </div>
      <p style={{ margin: '0 0 1rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        {percent === 100
          ? '🎉 Course complete! Amazing work!'
          : percent >= 50
          ? `🔥 ${percent}% complete — keep going!`
          : `${percent}% complete — let's get started!`}
      </p>

      {/* Topic list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {topics.map(topic => {
          const done = completed.includes(topic.id);
          return (
            <label
              key={topic.id}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                cursor: 'pointer', padding: '0.5rem 0.75rem',
                borderRadius: 8, transition: 'background 0.15s',
                background: done ? '#f0fdf4' : 'transparent'
              }}
              htmlFor={`progress-${topic.id}`}
            >
              <input
                type="checkbox"
                id={`progress-${topic.id}`}
                checked={done}
                onChange={() => toggle(topic.id)}
                style={{ display: 'none' }}
              />
              <div style={{
                width: 20, height: 20, borderRadius: 6,
                border: `2px solid ${done ? '#16a34a' : 'var(--color-border)'}`,
                background: done ? '#16a34a' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, transition: 'all 0.2s ease'
              }}>
                {done && (
                  <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span style={{
                fontSize: '0.875rem', fontWeight: 500,
                color: done ? '#15803d' : 'var(--color-text)',
                textDecoration: done ? 'line-through' : 'none'
              }}>
                {topic.title}
              </span>
            </label>
          );
        })}
      </div>

      {/* Reset */}
      {completed.length > 0 && (
        <button
          onClick={() => setCompleted([])}
          style={{
            marginTop: '1rem', width: '100%', padding: '0.5rem',
            border: '1.5px solid var(--color-border)', borderRadius: 8,
            background: 'none', cursor: 'pointer',
            fontSize: '0.8rem', color: 'var(--color-text-muted)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fca5a5'; e.currentTarget.style.color = '#dc2626'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
        >
          Reset Progress
        </button>
      )}
    </div>
  );
}
