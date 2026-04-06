const TEAM = [
  { id: 1, name: 'Alex Rivera',   role: 'Frontend Lead',    avatar: 'AR', color: '#6366f1', tasks: 8,  status: 'online',  email: 'alex@taskflow.io' },
  { id: 2, name: 'Beth Chen',     role: 'Backend Engineer', avatar: 'BC', color: '#ec4899', tasks: 5,  status: 'online',  email: 'beth@taskflow.io' },
  { id: 3, name: 'Carlos Diaz',   role: 'DevOps Engineer',  avatar: 'CD', color: '#14b8a6', tasks: 4,  status: 'away',    email: 'carlos@taskflow.io' },
  { id: 4, name: 'Diana Kapoor',  role: 'UI/UX Designer',   avatar: 'DK', color: '#f59e0b', tasks: 6,  status: 'online',  email: 'diana@taskflow.io' },
  { id: 5, name: 'Ethan Moore',   role: 'QA Engineer',      avatar: 'EM', color: '#8b5cf6', tasks: 3,  status: 'offline', email: 'ethan@taskflow.io' },
  { id: 6, name: 'Fiona Walsh',   role: 'Product Manager',  avatar: 'FW', color: '#10b981', tasks: 10, status: 'online',  email: 'fiona@taskflow.io' },
];

const STATUS_DOT = {
  online:  { color: '#10b981', label: 'Online' },
  away:    { color: '#f59e0b', label: 'Away' },
  offline: { color: '#6b7280', label: 'Offline' },
};

const SKILLS = {
  1: ['React', 'TypeScript', 'CSS'],
  2: ['Node.js', 'PostgreSQL', 'Redis'],
  3: ['Docker', 'Kubernetes', 'CI/CD'],
  4: ['Figma', 'Prototyping', 'Research'],
  5: ['Selenium', 'Cypress', 'Jest'],
  6: ['Agile', 'Roadmaps', 'Analytics'],
};

export default function Team() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--color-text-primary)' }}>
            Team
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {TEAM.filter(m => m.status === 'online').length} of {TEAM.length} members online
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
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          Invite Member
        </button>
      </div>

      {/* Online status summary bar */}
      <div className="flex gap-4 mb-8 flex-wrap">
        {Object.entries(STATUS_DOT).map(([key, val]) => (
          <div key={key} className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: 'var(--color-surface-1)', border: '1px solid var(--color-surface-3)' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: val.color, boxShadow: `0 0 6px ${val.color}` }} />
            <span className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
              {val.label}: {TEAM.filter(m => m.status === key).length}
            </span>
          </div>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {TEAM.map(member => {
          const dot = STATUS_DOT[member.status];
          return (
            <div
              key={member.id}
              className="group rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1"
              style={{
                background: 'var(--color-surface-1)',
                border: '1px solid var(--color-surface-3)',
                boxShadow: 'var(--shadow-card)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = member.color + '55';
                e.currentTarget.style.boxShadow = `0 0 24px -4px ${member.color}33, var(--shadow-card)`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-surface-3)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card)';
              }}
            >
              {/* Avatar + status */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold"
                    style={{ background: `${member.color}25`, color: member.color }}>
                    {member.avatar}
                  </div>
                  {/* Status dot */}
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2"
                    style={{
                      background: dot.color,
                      borderColor: 'var(--color-surface-1)',
                      boxShadow: `0 0 6px ${dot.color}`,
                    }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm truncate" style={{ color: 'var(--color-text-primary)' }}>
                    {member.name}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                    {member.role}
                  </p>
                  <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--color-text-muted)' }}>
                    {member.email}
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {(SKILLS[member.id] || []).map(skill => (
                  <span key={skill}
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      background: `${member.color}18`,
                      color: member.color,
                    }}>
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer: task count + message button */}
              <div className="flex items-center justify-between pt-3"
                style={{ borderTop: '1px solid var(--color-surface-3)' }}>
                <div className="flex items-center gap-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ color: 'var(--color-text-muted)' }}>
                    <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {member.tasks} tasks assigned
                  </span>
                </div>
                <button
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
                  style={{
                    background: `${member.color}18`,
                    color: member.color,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${member.color}30`; }}
                  onMouseLeave={e => { e.currentTarget.style.background = `${member.color}18`; }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Message
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
