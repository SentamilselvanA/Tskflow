import TaskCard from './TaskCard';

const COLUMN_ICONS = {
  todo: (
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
  ),
  inprogress: (
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
  ),
  done: (
    <><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>
  ),
};

const COLUMN_STYLE = {
  todo:       { accent: '#94a3b8', glow: '#94a3b855' },
  inprogress: { accent: '#f59e0b', glow: '#f59e0b55' },
  done:       { accent: '#10b981', glow: '#10b98155' },
};

const STATUSES = ['todo', 'inprogress', 'done'];

export default function Column({ id, title, tasks, onAddClick, onDeleteTask, onMoveTask, onStatusCycle }) {
  const style = COLUMN_STYLE[id];
  const colIndex = STATUSES.indexOf(id);

  return (
    <div className="flex flex-col rounded-3xl min-w-0 flex-1"
      style={{
        background: 'var(--color-surface-1)',
        border: '1px solid var(--color-surface-3)',
        minHeight: '520px',
      }}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: `color-mix(in srgb, ${style.accent} 15%, transparent)` }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={style.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {COLUMN_ICONS[id]}
            </svg>
          </div>
          <span className="font-semibold text-sm" style={{ color: 'var(--color-text-primary)' }}>
            {title}
          </span>
          <span className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold"
            style={{
              background: `color-mix(in srgb, ${style.accent} 20%, transparent)`,
              color: style.accent,
            }}>
            {tasks.length}
          </span>
        </div>

        {/* Add task button */}
        <button
          onClick={onAddClick}
          className="w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-200"
          style={{ background: 'var(--color-surface-3)', color: 'var(--color-text-secondary)' }}
          onMouseEnter={e => {
            e.currentTarget.style.background = `color-mix(in srgb, ${style.accent} 25%, transparent)`;
            e.currentTarget.style.color = style.accent;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'var(--color-surface-3)';
            e.currentTarget.style.color = 'var(--color-text-secondary)';
          }}
          title={`Add task to ${title}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>

      {/* Divider */}
      <div className="mx-4 mb-3 h-px" style={{ background: `linear-gradient(to right, ${style.accent}44, transparent)` }} />

      {/* Task List */}
      <div className="flex-1 flex flex-col gap-2 px-3 pb-4 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center py-10 gap-3 opacity-40">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={style.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="4" />
              <path d="M9 12h6M9 8h6M9 16h4" />
            </svg>
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>No tasks yet</span>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={() => onDeleteTask(task.id)}
              onMove={{
                canLeft: colIndex > 0,
                canRight: colIndex < STATUSES.length - 1,
              }}
              onMove={dir => onMoveTask(task.id, dir === 'left'
                ? STATUSES[colIndex - 1]
                : STATUSES[colIndex + 1]
              )}
              onStatusCycle={() => onStatusCycle(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
