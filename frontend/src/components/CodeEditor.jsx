import { useEffect, useRef, useState } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { java } from '@codemirror/lang-java';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';

const langExtension = (langId) => {
  switch (langId) {
    case 'python': return python();
    case 'javascript': return javascript({ jsx: true });
    case 'java': return java();
    case 'c':
    case 'cpp': return cpp();
    default: return javascript();
  }
};

export default function CodeEditor({ initialCode = '', language = 'python', expectedOutput = '' }) {
  const editorRef = useRef(null);
  const viewRef = useRef(null);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [ran, setRan] = useState(false);

  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      doc: initialCode,
      extensions: [
        basicSetup,
        oneDark,
        langExtension(language),
        EditorView.lineWrapping,
      ],
    });

    const view = new EditorView({
      state,
      parent: editorRef.current,
    });

    viewRef.current = view;
    return () => view.destroy();
  }, []);  // eslint-disable-line

  const handleRun = () => {
    setRunning(true);
    setRan(false);

    // Simulate execution with a short delay
    setTimeout(() => {
      const code = viewRef.current?.state.doc.toString() || '';
      setOutput(simulateOutput(code, language, expectedOutput));
      setRunning(false);
      setRan(true);
    }, 800);
  };

  const handleReset = () => {
    if (!viewRef.current) return;
    viewRef.current.dispatch({
      changes: { from: 0, to: viewRef.current.state.doc.length, insert: initialCode }
    });
    setOutput('');
    setRan(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Editor */}
      <div style={{
        borderRadius: 12, overflow: 'hidden',
        border: '1px solid #1e293b',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
      }}>
        <div style={{
          background: '#1a2236', padding: '0.5rem 1rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid #1e293b'
        }}>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {['#ff5f57', '#ffbd2e', '#28ca41'].map((c, i) => (
              <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
            ))}
          </div>
          <span style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
            {language}.{language === 'python' ? 'py' : language === 'javascript' ? 'js' : language === 'java' ? 'java' : 'c'}
          </span>
        </div>
        <div ref={editorRef} style={{ maxHeight: 320, overflowY: 'auto' }} />
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button
          className="btn-primary"
          onClick={handleRun}
          disabled={running}
          id="run-code-btn"
          style={{ minWidth: 100 }}
        >
          {running ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin 1s linear infinite' }}>
                <path d="M21 12a9 9 0 11-6.219-8.56" strokeLinecap="round" />
              </svg>
              Running...
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5,3 19,12 5,21" />
              </svg>
              Run Code
            </>
          )}
        </button>
        <button className="btn-secondary" onClick={handleReset}>Reset</button>
      </div>

      {/* Output */}
      {ran && (
        <div style={{ animation: 'fadeInUp 0.3s ease' }}>
          <div style={{
            background: '#0f172a', borderRadius: 12, padding: '1rem 1.25rem',
            border: '1px solid #1e293b'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28ca41' }} />
              <span style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>Output</span>
            </div>
            <pre style={{
              margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.825rem',
              color: '#e2e8f0', lineHeight: 1.7, whiteSpace: 'pre-wrap'
            }}>
              {output}
            </pre>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

function simulateOutput(code, language, expected) {
  // Return the expected output when available (simulated execution)
  if (expected) return expected;

  // Simple pattern-based simulation
  const lines = [];
  const printPy = /print\s*\(\s*(?:f?)["']([^"']+)["']\s*\)/g;
  const printJs = /console\.log\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/g;
  const printJava = /System\.out\.println\s*\(\s*["']([^"']+)["']\s*\)/g;
  const printC = /printf\s*\(\s*["']([^"']+)["']/g;

  let match;
  const pattern = language === 'python' ? printPy : language === 'javascript' ? printJs : language === 'java' ? printJava : printC;

  while ((match = pattern.exec(code)) !== null) {
    lines.push(match[1].replace(/\\n/g, '\n').replace(/\\t/g, '\t'));
  }

  return lines.length > 0 ? lines.join('\n') : '(Program executed successfully)';
}
