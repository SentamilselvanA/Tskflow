const STAT_CONFIG = [
  {
    label: 'Total Tasks',
    key: 'total',
    icon: (
      <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    ),
    color: 'var(--color-brand-400)',
    bg: 'color-mix(in srgb, var(--color-brand-500) 15%, transparent)',
  },
  {
    label: 'In Progress',
    key: 'inprogress',
    icon: <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />,
    color: '#f59e0b',
    bg: 'color-mix(in srgb, #f59e0b 15%, transparent)',
  },
  {
    label: 'Completed',
    key: 'done',
    icon: <><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>,
    color: '#10b981',
    bg: 'color-mix(in srgb, #10b981 15%, transparent)',
  },
  {
    label: 'Overdue',
    key: 'overdue',
    icon: <><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></>,
    color: '#ef4444',
    bg: 'color-mix(in srgb, #ef4444 15%, transparent)',
  },
];

export default function StatsBar({ tasks }) {
  const now = new Date();

  const stats = {
    total: tasks.length,
    inprogress: tasks.filter(t => t.status === 'inprogress').length,
    done: tasks.filter(t => t.status === 'done').length,
    overdue: tasks.filter(t => t.status !== 'done' && t.dueDate && new Date(t.dueDate) < now).length,
  };

  const completionPct = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className="px-6 mb-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {STAT_CONFIG.map(cfg => (
          <div
            key={cfg.key}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              background: 'var(--color-surface-1)',
              border: '1px solid var(--color-surface-3)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: cfg.bg }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={cfg.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {cfg.icon}
              </svg>
            </div>
            <div>
              <div className="text-2xl font-bold leading-none" style={{ color: cfg.color }}>
                {stats[cfg.key]}
              </div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                {cfg.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
          Overall Progress
        </span>
        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${completionPct}%`,
              background: 'linear-gradient(90deg, var(--color-brand-500), var(--color-brand-400))',
            }}
          />
        </div>
        <span className="text-xs font-semibold" style={{ color: 'var(--color-brand-400)' }}>
          {completionPct}%
        </span>
      </div>
    </div>
  );
}
