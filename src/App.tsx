import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, GlassWater } from 'lucide-react';
import './index.css';

import HomePage from './pages/Home';
import BarDetailsPage from './pages/BarDetails';
import AddBarPage from './pages/AddBar';

function App() {
  const location = useLocation();

  return (
    <div className="container">
      {/* Header */}
      <header style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 0' }}>
        <div style={{ backgroundColor: 'var(--accent-primary)', padding: '0.5rem', borderRadius: 'var(--radius-lg)' }}>
          <GlassWater size={24} color="white" />
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.025em' }}>BarTracker</h2>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, paddingBottom: '5rem' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/bar/:id" element={<BarDetailsPage />} />
          <Route path="/add-bar" element={<AddBarPage />} />
        </Routes>
      </main>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 'calc(4rem + env(safe-area-inset-bottom))',
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        justifyContent: 'center',
        paddingBottom: 'env(safe-area-inset-bottom)',
        zIndex: 50
      }}>
        <nav style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          width: '100%',
          maxWidth: '600px',
        }}>
          <Link to="/" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.25rem',
            textDecoration: 'none',
            color: location.pathname === '/' ? 'var(--accent-primary)' : 'var(--text-muted)',
            transition: 'color var(--transition-fast)'
          }}>
            <Home size={24} />
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Home</span>
          </Link>
          
          <Link to="/add-bar" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.25rem',
            textDecoration: 'none',
            color: location.pathname === '/add-bar' ? 'var(--accent-primary)' : 'var(--text-muted)',
            transition: 'color var(--transition-fast)'
          }}>
            <PlusCircle size={24} />
            <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Add Bar</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}

export default App;
