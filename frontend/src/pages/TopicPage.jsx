import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import CodeEditor from '../components/CodeEditor.jsx';
import Quiz from '../components/Quiz.jsx';
import languages from '../data/languages.json';

const langData = {
  python: () => import('../data/python.json'),
  javascript: () => import('../data/javascript.json'),
  java: () => import('../data/java.json'),
  c: () => import('../data/c.json'),
  cpp: () => import('../data/cpp.json'),
};

export default function TopicPage() {
  const { langId, topicId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('learn');

  const meta = languages.find(l => l.id === langId);

  useEffect(() => {
    if (!langId || !langData[langId]) return;
    setData(null);
    langData[langId]().then(m => setData(m.default || m));
  }, [langId]);

  if (!meta) return (
    <div style={{ textAlign: 'center', padding: '5rem' }}>
      <h2>Language not found</h2>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );

  const topics = data?.topics || [];
  const topic = topics.find(t => t.id === topicId);
  const topicIndex = topics.findIndex(t => t.id === topicId);
  const prevTopic = topicIndex > 0 ? topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < topics.length - 1 ? topics[topicIndex + 1] : null;

  if (data && !topic) return (
    <div style={{ textAlign: 'center', padding: '5rem' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😕</div>
      <h2>Topic Not Found</h2>
      <Link to={`/language/${langId}`} className="btn-primary">Back to {meta.name}</Link>
    </div>
  );

  const tabs = [
    { id: 'learn', label: '📖 Learn' },
    { id: 'code', label: '💻 Code Editor' },
    { id: 'quiz', label: '🧠 Quiz' },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(160deg, ${meta.accent}80, white)`,
        padding: '2rem 1.5rem',
        borderBottom: '1px solid var(--color-border)'
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: '1rem', fontSize: '0.82rem', color: 'var(--color-text-muted)', display: 'flex', flexWrap: 'wrap', gap: '0.25rem', alignItems: 'center' }}>
            <Link to="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</Link>
            {' / '}
            <Link to={`/language/${langId}`} style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>{meta.name}</Link>
            {' / '}
            <span style={{ color: 'var(--color-text)' }}>{topic?.title || topicId}</span>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '1.75rem' }}>{meta.icon}</span>
            <div>
              <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.75rem', fontWeight: 900 }}>
                {meta.name} — {topic?.title || topicId}
              </h1>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                {topic?.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        padding: '0 1.5rem'
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', gap: '0.25rem' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              id={`tab-${tab.id}`}
              style={{
                padding: '0.875rem 1.25rem',
                border: 'none', background: 'none',
                cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600,
                color: activeTab === tab.id ? 'var(--color-brand-600)' : 'var(--color-text-muted)',
                borderBottom: activeTab === tab.id ? '2px solid var(--color-brand-600)' : '2px solid transparent',
                transition: 'all 0.2s ease',
                fontFamily: 'var(--font-sans)'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {!data ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[1,2,3].map(i => (
              <div key={i} style={{
                height: 80, borderRadius: 16,
                background: 'var(--color-surface-3)',
                animation: 'pulse 1.5s ease infinite'
              }} />
            ))}
          </div>
        ) : (
          <div className="animate-fade-in">
            {/* LEARN TAB */}
            {activeTab === 'learn' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Explanation Card */}
                <div className="card" style={{ padding: '2rem' }}>
                  <h2 style={{ margin: '0 0 1rem', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-brand-700)' }}>
                    📖 Explanation
                  </h2>
                  <div style={{
                    whiteSpace: 'pre-wrap', lineHeight: 1.8,
                    fontSize: '0.925rem', color: 'var(--color-text)'
                  }}>
                    {topic.content.explanation}
                  </div>
                </div>

                {/* Code Example */}
                <div className="card" style={{ padding: '2rem' }}>
                  <h2 style={{ margin: '0 0 1rem', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-brand-700)' }}>
                    💡 Code Example
                  </h2>
                  <pre className="code-block">{topic.content.code}</pre>
                </div>

                {/* Expected Output */}
                <div className="card" style={{ padding: '2rem' }}>
                  <h2 style={{ margin: '0 0 1rem', fontSize: '1.15rem', fontWeight: 700 }}>
                    🖥️ Expected Output
                  </h2>
                  <div style={{
                    background: '#0f172a', borderRadius: 10,
                    padding: '1rem 1.25rem', border: '1px solid #1e293b'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28ca41' }} />
                      <span style={{ fontSize: '0.7rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>stdout</span>
                    </div>
                    <pre style={{
                      margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
                      color: '#a3e635', lineHeight: 1.7, whiteSpace: 'pre-wrap'
                    }}>
                      {topic.content.output}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* CODE EDITOR TAB */}
            {activeTab === 'code' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="card" style={{ padding: '2rem' }}>
                  <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem', fontWeight: 700 }}>
                    💻 Code Playground
                  </h2>
                  <p style={{ margin: '0 0 1.5rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    Edit the code below and click Run to see the output. Experiment freely!
                  </p>
                  <CodeEditor
                    initialCode={topic.content.code}
                    language={langId}
                    expectedOutput={topic.content.output}
                  />
                </div>

                <div style={{
                  background: 'var(--color-brand-50)',
                  border: '1px solid var(--color-brand-200)',
                  borderRadius: 12, padding: '1rem 1.25rem',
                  fontSize: '0.85rem', color: 'var(--color-brand-700)'
                }}>
                  💡 <strong>Tip:</strong> This is a simulated environment. For real execution, copy the code to a local IDE or use online compilers like repl.it, CodePen, or JDoodle.
                </div>
              </div>
            )}

            {/* QUIZ TAB */}
            {activeTab === 'quiz' && (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.25rem', fontWeight: 700 }}>
                    🧠 Knowledge Check
                  </h2>
                  <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                    Test what you've learned about {topic.title} in {meta.name}.
                  </p>
                </div>
                <Quiz questions={topic.quiz} />
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        {data && (
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginTop: '3rem', paddingTop: '2rem',
            borderTop: '1px solid var(--color-border)'
          }}>
            {prevTopic ? (
              <button
                className="btn-secondary"
                onClick={() => navigate(`/language/${langId}/${prevTopic.id}`)}
                id="prev-topic-btn"
              >
                ← {prevTopic.title}
              </button>
            ) : (
              <button
                className="btn-secondary"
                onClick={() => navigate(`/language/${langId}`)}
              >
                ← Back to {meta.name}
              </button>
            )}
            {nextTopic && (
              <button
                className="btn-primary"
                onClick={() => navigate(`/language/${langId}/${nextTopic.id}`)}
                id="next-topic-btn"
              >
                {nextTopic.title} →
              </button>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>
    </div>
  );
}
