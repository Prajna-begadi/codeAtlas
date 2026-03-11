import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import LanguagesPage from './pages/LanguagesPage.jsx';
import LanguagePage from './pages/LanguagePage.jsx';
import TopicPage from './pages/TopicPage.jsx';
import ChatbotPage from './pages/ChatbotPage.jsx';

function Footer() {
  return (
    <footer style={{
      background: 'var(--color-surface)',
      borderTop: '1px solid var(--color-border)',
      padding: '2rem 1.5rem',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <div style={{
            width: 28, height: 28,
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 700, fontSize: '0.8rem'
          }}>C</div>
          <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--color-text)' }}>
            Code<span style={{ color: 'var(--color-brand-600)' }}>Atlas</span>
          </span>
        </div>
        <p style={{ margin: '0 0 0.5rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          Learn programming languages with clear explanations and practical examples.
        </p>
        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--color-text-subtle)' }}>
          Built with React + Vite + Tailwind CSS
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/languages" element={<LanguagesPage />} />
            <Route path="/language/:langId" element={<LanguagePage />} />
            <Route path="/language/:langId/:topicId" element={<TopicPage />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="*" element={
              <div style={{ textAlign: 'center', padding: '5rem 1.5rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🗺️</div>
                <h1 style={{ margin: '0 0 0.5rem' }}>404 — Page Not Found</h1>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                  Looks like you've gone off the atlas.
                </p>
                <a href="/" className="btn-primary">← Back to Home</a>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
