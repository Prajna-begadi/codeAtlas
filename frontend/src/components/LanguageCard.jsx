import { useNavigate } from 'react-router-dom';

export default function LanguageCard({ language }) {
  const navigate = useNavigate();
  const levelColors = {
    'Beginner': { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
    'Intermediate': { bg: '#fff7ed', text: '#ea580c', border: '#fed7aa' },
    'Advanced': { bg: '#faf5ff', text: '#7c3aed', border: '#e9d5ff' },
  };
  const lc = levelColors[language.level] || levelColors.Beginner;

  return (
    <div
      className="card"
      onClick={() => navigate(`/language/${language.id}`)}
      style={{ cursor: 'pointer', padding: '1.5rem', width: 220, flexShrink: 0 }}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/language/${language.id}`)}
    >
      {/* Icon */}
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: language.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.75rem', marginBottom: '1rem'
      }}>
        {language.icon}
      </div>

      {/* Name and level */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
        <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>{language.name}</h3>
        <span className="badge" style={{ background: lc.bg, color: lc.text, border: `1px solid ${lc.border}` }}>
          {language.level}
        </span>
      </div>

      {/* Description */}
      <p style={{
        margin: 0, fontSize: '0.8rem', color: 'var(--color-text-muted)',
        lineHeight: 1.5, display: '-webkit-box',
        WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
      }}>
        {language.tagline}
      </p>

      {/* Arrow */}
      <div style={{
        marginTop: '1rem', display: 'flex', alignItems: 'center',
        gap: '0.25rem', color: 'var(--color-brand-600)', fontSize: '0.8rem', fontWeight: 600
      }}>
        Explore
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
