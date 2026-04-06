export default function Header({ searchQuery, onSearchChange }) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        background: 'linear-gradient(to bottom, var(--color-surface-0) 60%, transparent)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, var(--color-brand-500), var(--color-brand-700))',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>
          Task<span style={{ color: 'var(--color-brand-400)' }}>Flow</span>
        </span>
      </div>

      {/* Search */}
      <div className="relative hidden sm:block">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ color: 'var(--color-text-muted)' }}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          placeholder="Search tasks…"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="pl-9 pr-4 py-2 text-sm rounded-xl outline-none transition-all duration-200 w-56"
          style={{
            background: 'var(--color-surface-2)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-surface-3)',
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--color-brand-500)'; e.target.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--color-brand-500) 20%, transparent)'; }}
          onBlur={e => { e.target.style.borderColor = 'var(--color-surface-3)'; e.target.style.boxShadow = 'none'; }}
        />
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer"
          style={{ background: 'linear-gradient(135deg, var(--color-brand-400), var(--color-brand-700))' }}>
          T
        </div>
      </div>
    </header>
  );
}
