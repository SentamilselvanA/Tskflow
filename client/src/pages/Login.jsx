import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function InputField({ label, type = 'text', value, onChange, placeholder, icon }) {
  const [focused, setFocused] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-widest"
        style={{ color: 'var(--color-text-muted)' }}>
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: focused ? 'var(--color-brand-400)' : 'var(--color-text-muted)', transition: 'color 0.2s' }}>
          {icon}
        </span>
        <input
          type={isPassword && showPw ? 'text' : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full pl-11 pr-11 py-3.5 rounded-2xl text-sm outline-none transition-all duration-200"
          style={{
            background: focused
              ? 'color-mix(in srgb, var(--color-surface-3) 80%, var(--color-brand-900) 20%)'
              : 'var(--color-surface-2)',
            border: `1.5px solid ${focused ? 'var(--color-brand-500)' : 'var(--color-surface-3)'}`,
            boxShadow: focused ? '0 0 0 4px color-mix(in srgb, var(--color-brand-500) 15%, transparent)' : 'none',
            color: 'var(--color-text-primary)',
          }}
        />
        {isPassword && (
          <button type="button" onClick={() => setShowPw(v => !v)}
            className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-150"
            style={{ color: 'var(--color-text-muted)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-brand-400)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}
          >
            {showPw ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Login failed.'); return; }
      localStorage.setItem('tf_user', JSON.stringify(data.user));
      navigate('/');
    } catch {
      setError('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: 'var(--color-surface-0)' }}>

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div style={{
          position: 'absolute', width: 700, height: 700,
          top: '-200px', left: '-150px', borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, var(--color-brand-700) 18%, transparent), transparent 65%)',
          filter: 'blur(80px)',
        }} />
        <div style={{
          position: 'absolute', width: 500, height: 500,
          bottom: '-100px', right: '-100px', borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, #7c3aed 14%, transparent), transparent 65%)',
          filter: 'blur(80px)',
        }} />
        <div style={{
          position: 'absolute', width: 300, height: 300,
          top: '40%', right: '20%', borderRadius: '50%',
          background: 'radial-gradient(circle, color-mix(in srgb, #ec4899 8%, transparent), transparent 65%)',
          filter: 'blur(60px)',
        }} />
      </div>

      {/* Grid overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" aria-hidden
        style={{
          backgroundImage: 'linear-gradient(var(--color-text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-text-primary) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }} />

      {/* Card */}
      <div className="relative w-full max-w-md" style={{ animation: 'cardIn 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>

        {/* Glow border effect */}
        <div className="absolute -inset-px rounded-3xl pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-brand-500) 40%, transparent), transparent 50%, color-mix(in srgb, #7c3aed 30%, transparent))',
            borderRadius: '24px',
          }} />

        <div className="relative rounded-3xl p-8"
          style={{
            background: 'color-mix(in srgb, var(--color-surface-1) 95%, transparent)',
            backdropFilter: 'blur(24px)',
            border: '1px solid var(--color-surface-3)',
            boxShadow: '0 32px 80px -12px rgba(0,0,0,0.7)',
          }}>

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{
                background: 'linear-gradient(135deg, var(--color-brand-500), var(--color-brand-700))',
                boxShadow: '0 0 40px -4px color-mix(in srgb, var(--color-brand-500) 60%, transparent)',
              }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
              Welcome back
            </h1>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
              Sign in to your <span style={{ color: 'var(--color-brand-400)' }}>TaskFlow</span> workspace
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              }
            />
            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }
            />

            {error && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                style={{
                  background: 'color-mix(in srgb, #ef4444 12%, transparent)',
                  border: '1px solid color-mix(in srgb, #ef4444 30%, transparent)',
                  color: '#f87171',
                }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
                </svg>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="relative w-full py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 mt-2 overflow-hidden"
              style={{
                background: loading
                  ? 'var(--color-surface-3)'
                  : 'linear-gradient(135deg, var(--color-brand-500), var(--color-brand-700))',
                color: loading ? 'var(--color-text-muted)' : 'white',
                boxShadow: loading ? 'none' : '0 0 32px -4px color-mix(in srgb, var(--color-brand-500) 50%, transparent)',
              }}
              onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 0 40px -4px color-mix(in srgb, var(--color-brand-500) 70%, transparent)'; } }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = loading ? 'none' : '0 0 32px -4px color-mix(in srgb, var(--color-brand-500) 50%, transparent)'; }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Signing in…
                </span>
              ) : 'Sign In →'}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'var(--color-surface-3)' }} />
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>or</span>
            <div className="flex-1 h-px" style={{ background: 'var(--color-surface-3)' }} />
          </div>

          <p className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register"
              className="font-semibold transition-colors duration-150"
              style={{ color: 'var(--color-brand-400)', textDecoration: 'none' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-brand-300)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-brand-400)'}
            >
              Create account
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
