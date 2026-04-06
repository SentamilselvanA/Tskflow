const PROJECTS = [
  { id: 1, name: 'TaskFlow Redesign', desc: 'Full UI/UX overhaul of the task management platform.', color: '#6366f1', tasks: 12, done: 8, members: ['A', 'B', 'C'] },
  { id: 2, name: 'API Gateway',       desc: 'Build a centralised API layer with rate limiting and auth.', color: '#ec4899', tasks: 7, done: 2, members: ['D', 'E'] },
  { id: 3, name: 'Mobile App',        desc: 'React Native app for iOS and Android.', color: '#14b8a6', tasks: 20, done: 5, members: ['A', 'C', 'F'] },
  { id: 4, name: 'Analytics Dashboard', desc: 'Real-time metrics and reporting suite.', color: '#f59e0b', tasks: 9, done: 9, members: ['B', 'D'] },
  { id: 5, name: 'Payment Integration', desc: 'Stripe & PayPal checkout flow.', color: '#8b5cf6', tasks: 5, done: 1, members: ['E', 'F'] },
  { id: 6, name: 'Onboarding Flow',   desc: 'Step-by-step user onboarding wizard.', color: '#10b981', tasks: 6, done: 6, members: ['A', 'B'] },
];

const AVATAR_COLORS = {
  A: '#6366f1', B: '#ec4899', C: '#14b8a6',
  D: '#f59e0b', E: '#8b5cf6', F: '#10b981',
};

export default function Projects() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--color-text-primary)' }}>
            Projects
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {PROJECTS.length} active projects
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200"
          style={{
            background: 'linear-gradient(135deg, var(--color-brand-500), var(--color-brand-700))',
            color: 'white',
            boxShadow: 'var(--shadow-glow)',
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {PROJECTS.map(project => {
          const pct = project.tasks > 0 ? Math.round((project.done / project.tasks) * 100) : 0;
          const isComplete = pct === 100;
          return (
            <div
              key={project.id}
              className="group rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:-translate-y-1"
              style={{
                background: 'var(--color-surface-1)',
                border: '1px solid var(--color-surface-3)',
                boxShadow: 'var(--shadow-card)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = project.color + '66';
                e.currentTarget.style.boxShadow = `0 0 24px -4px ${project.color}33, var(--shadow-card)`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-surface-3)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card)';
              }}
            >
              {/* Top: icon + status badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${project.color}22`, flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={project.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: isComplete ? 'color-mix(in srgb, #10b981 15%, transparent)' : `${project.color}22`,
                    color: isComplete ? '#10b981' : project.color,
                  }}>
                  {isComplete ? '✓ Done' : 'Active'}
                </span>
              </div>

              {/* Name & description */}
              <h3 className="font-bold text-base mb-1" style={{ color: 'var(--color-text-primary)' }}>
                {project.name}
              </h3>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                {project.desc}
              </p>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span style={{ color: 'var(--color-text-muted)' }}>{project.done}/{project.tasks} tasks</span>
                  <span style={{ color: project.color }} className="font-semibold">{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-surface-3)' }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, background: project.color }} />
                </div>
              </div>

              {/* Footer: members */}
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {project.members.map(m => (
                    <div key={m}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2"
                      style={{
                        background: AVATAR_COLORS[m],
                        color: 'white',
                        borderColor: 'var(--color-surface-1)',
                      }}>
                      {m}
                    </div>
                  ))}
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: project.color }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
