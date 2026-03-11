import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--color-border)',
      boxShadow: '0 1px 8px rgba(0,0,0,0.05)'
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        padding: '0 1.5rem',
        height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 32, height: 32,
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 700, fontSize: '0.9rem'
          }}>C</div>
          <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-text)' }}>
            Code<span style={{ color: 'var(--color-brand-600)' }}>Atlas</span>
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/languages" className={`nav-link ${isActive('/language') || location.pathname === '/languages' ? 'active' : ''}`}>Languages</Link>
          <Link to="/chatbot" className={`nav-link ${isActive('/chatbot') ? 'active' : ''}`}>Chatbot</Link>
        </div>
      </div>
    </nav>
  );
}
