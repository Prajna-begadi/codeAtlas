import { useState } from 'react';

export default function Quiz({ questions }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  if (!questions || questions.length === 0) return null;

  const q = questions[current];
  const isAnswered = selected !== null;
  const isLast = current === questions.length - 1;

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelected(idx);
    setAnswers(prev => [...prev, { q: current, answer: idx, correct: idx === q.correct }]);
  };

  const handleNext = () => {
    if (isLast) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  };

  const score = answers.filter(a => a.correct).length;

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const emoji = pct === 100 ? '🏆' : pct >= 60 ? '🎉' : '📚';
    return (
      <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{emoji}</div>
        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>Quiz Complete!</h3>
        <p style={{ margin: '0 0 1.5rem', color: 'var(--color-text-muted)' }}>
          Your Score: <strong style={{ color: 'var(--color-brand-600)', fontSize: '1.1rem' }}>
            {score} / {questions.length}
          </strong>
          {' '}({pct}%)
        </p>
        <div className="progress-bar-track" style={{ marginBottom: '1.5rem', maxWidth: 300, margin: '0 auto 1.5rem' }}>
          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <p style={{ margin: '0 0 1.5rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          {pct === 100 ? 'Perfect score! You mastered this topic! 🌟'
            : pct >= 80 ? 'Great job! Almost there!'
            : pct >= 60 ? 'Good effort! Review the topics you missed.'
            : 'Keep practicing — you\'ll get it!'}
        </p>
        <button className="btn-primary" onClick={handleRestart}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>🧠</span> Quiz
        </h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
          {current + 1} / {questions.length}
        </span>
      </div>

      {/* Progress */}
      <div className="progress-bar-track" style={{ marginBottom: '1.25rem' }}>
        <div className="progress-bar-fill" style={{ width: `${((current) / questions.length) * 100}%` }} />
      </div>

      {/* Question */}
      <p style={{ margin: '0 0 1rem', fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.5 }}>
        {current + 1}. {q.question}
      </p>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
        {q.options.map((opt, idx) => {
          let cls = 'quiz-option';
          if (isAnswered) {
            if (idx === q.correct) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          }
          return (
            <button
              key={idx}
              className={cls}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              id={`quiz-option-${current}-${idx}`}
            >
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 22, height: 22, borderRadius: '50%',
                background: 'var(--color-surface-3)', fontSize: '0.75rem',
                fontWeight: 700, marginRight: '0.5rem', flexShrink: 0
              }}>
                {String.fromCharCode(65 + idx)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {isAnswered && (
        <div style={{
          background: selected === q.correct ? '#f0fdf4' : '#fef2f2',
          border: `1px solid ${selected === q.correct ? '#bbf7d0' : '#fecaca'}`,
          borderRadius: 10, padding: '0.75rem 1rem',
          marginBottom: '1rem', fontSize: '0.85rem',
          color: selected === q.correct ? '#15803d' : '#dc2626'
        }}>
          <strong>{selected === q.correct ? '✓ Correct! ' : '✗ Incorrect. '}</strong>
          {q.explanation}
        </div>
      )}

      {/* Next button */}
      {isAnswered && (
        <button className="btn-primary" onClick={handleNext} style={{ width: '100%' }}>
          {isLast ? 'See Results' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}
