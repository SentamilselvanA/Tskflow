const PRIORITY_CONFIG = {
  high:   { label: 'High',   color: '#ef4444', bg: 'color-mix(in srgb, #ef4444 15%, transparent)' },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'color-mix(in srgb, #f59e0b 15%, transparent)' },
  low:    { label: 'Low',    color: '#10b981', bg: 'color-mix(in srgb, #10b981 15%, transparent)' },
};

const TAG_COLORS = [
  { color: '#6366f1', bg: 'color-mix(in srgb, #6366f1 15%, transparent)' },
  { color: '#ec4899', bg: 'color-mix(in srgb, #ec4899 15%, transparent)' },
  { color: '#14b8a6', bg: 'color-mix(in srgb, #14b8a6 15%, transparent)' },
  { color: '#8b5cf6', bg: 'color-mix(in srgb, #8b5cf6 15%, transparent)' },
  { color: '#f97316', bg: 'color-mix(in srgb, #f97316 15%, transparent)' },
];

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default function TaskCard({ task, onDelete, onMove, onStatusCycle }) {
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const isOverdue = task.status !== 'done' && task.dueDate && new Date(task.dueDate) < new Date();

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const MoveIcon = ({ direction }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {direction === 'left'
        ? <path d="m15 18-6-6 6-6" />
        : <path d="m9 18 6-6-6-6" />}
    </svg>
  );

  return (
    <div
      className="group relative rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
      style={{
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-surface-3)',
        boxShadow: 'var(--shadow-card)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'var(--color-brand-600)';
        e.currentTarget.style.boxShadow = 'var(--shadow-glow), var(--shadow-card)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--color-surface-3)';
        e.currentTarget.style.boxShadow = 'var(--shadow-card)';
      }}
    >
      {/* Priority stripe */}
      <div className="absolute left-0 top-4 bottom-4 w-1 rounded-full ml-[-1px]"
        style={{ background: priority.color, borderRadius: '0 4px 4px 0', left: 0 }} />

      {/* Top row: priority + actions */}
      <div className="flex items-start justify-between gap-2 mb-2 pl-3">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{ color: priority.color, background: priority.bg }}>
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: priority.color }} />
          {priority.label}
        </span>

        {/* Action buttons (appear on hover) */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {onMove.canLeft && (
            <button onClick={() => onMove('left')}
              className="p-1.5 rounded-lg transition-colors duration-150"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-3)'; e.currentTarget.style.color = 'var(--color-text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
              title="Move left"
            >
              <MoveIcon direction="left" />
            </button>
          )}
          {onMove.canRight && (
            <button onClick={() => onMove('right')}
              className="p-1.5 rounded-lg transition-colors duration-150"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-3)'; e.currentTarget.style.color = 'var(--color-text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
              title="Move right"
            >
              <MoveIcon direction="right" />
            </button>
          )}
          <button onClick={onDelete}
            className="p-1.5 rounded-lg transition-colors duration-150"
            style={{ color: 'var(--color-text-muted)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'color-mix(in srgb, #ef4444 15%, transparent)'; e.currentTarget.style.color = '#ef4444'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
            title="Delete task"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-sm leading-snug mb-1 pl-3"
        style={{
          color: task.status === 'done' ? 'var(--color-text-muted)' : 'var(--color-text-primary)',
          textDecoration: task.status === 'done' ? 'line-through' : 'none',
        }}>
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-xs leading-relaxed mb-3 pl-3" style={{ color: 'var(--color-text-secondary)' }}>
          {task.description.length > 90 ? task.description.slice(0, 90) + '…' : task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3 pl-3">
          {task.tags.map(tag => {
            const c = TAG_COLORS[hashString(tag) % TAG_COLORS.length];
            return (
              <span key={tag} className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ color: c.color, background: c.bg }}>
                #{tag}
              </span>
            );
          })}
        </div>
      )}

      {/* Footer: due date + checkbox */}
      <div className="flex items-center justify-between pl-3">
        {task.dueDate ? (
          <span className="flex items-center gap-1 text-xs"
            style={{ color: isOverdue ? '#ef4444' : 'var(--color-text-muted)' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {isOverdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
          </span>
        ) : <span />}

        {/* Done toggle */}
        <button
          onClick={onStatusCycle}
          className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0"
          style={{
            borderColor: task.status === 'done' ? '#10b981' : 'var(--color-surface-4)',
            background: task.status === 'done' ? '#10b981' : 'transparent',
          }}
          title={task.status === 'done' ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.status === 'done' && (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m20 6-11 11-5-5" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
