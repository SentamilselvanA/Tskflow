import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Team from './pages/Team';
import Login from './pages/Login';
import Register from './pages/Register';

const AUTH_ROUTES = ['/login', '/register'];

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const isAuthPage = AUTH_ROUTES.includes(location.pathname);

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-dvh overflow-hidden" style={{ background: 'var(--color-surface-0)' }}>

      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div style={{
          position: 'absolute', width: 600, height: 600,
          top: '-200px', left: '-100px', borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--color-brand-700) 12%, transparent), transparent 70%)',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400,
          bottom: '-100px', right: '-50px', borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, #7c3aed 10%, transparent), transparent 70%)',
          filter: 'blur(60px)',
        }} />
      </div>

      {/* Sidebar */}
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />

      {/* Main column */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative">
        {/* Top header */}
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto px-6 pb-8">
          <Routes>
            <Route path="/"         element={<Dashboard searchQuery={searchQuery} />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/team"     element={<Team />} />
            {/* Fallback */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center h-full gap-4 opacity-50">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ color: 'var(--color-brand-400)' }}>
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
                </svg>
                <p className="text-lg font-semibold" style={{ color: 'var(--color-text-secondary)' }}>Page not found</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </div>
  );
}
