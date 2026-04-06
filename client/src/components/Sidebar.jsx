import { NavLink, useLocation } from 'react-router-dom';
import { useState } from 'react';

const NAV = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    to: '/',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    to: '/projects',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      </svg>
    ),
    badge: 6,
  },
  {
    id: 'team',
    label: 'Team',
    to: '/team',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    badge: 6,
  },
];

const BOTTOM_NAV = [
  {
    id: 'settings',
    label: 'Settings',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();

  return (
    <>
      {/* Sidebar */}
      <aside
        className="flex flex-col h-full transition-all duration-300 flex-shrink-0 relative z-10"
        style={{
          width: collapsed ? '68px' : '220px',
          background: 'var(--color-surface-1)',
          borderRight: '1px solid var(--color-surface-3)',
        }}
      >
        {/* Logo area */}
        <div className="flex items-center px-4 py-5 gap-3 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--color-surface-3)', minHeight: '68px' }}>
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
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
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight whitespace-nowrap overflow-hidden"
              style={{ color: 'var(--color-text-primary)' }}>
              Task<span style={{ color: 'var(--color-brand-400)' }}>Flow</span>
            </span>
          )}
          {/* Collapse toggle */}
          <button
            onClick={onToggle}
            className="ml-auto w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-150"
            style={{ color: 'var(--color-text-muted)', background: 'transparent' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-3)'; e.currentTarget.style.color = 'var(--color-text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {collapsed
                ? <path d="m9 18 6-6-6-6" />
                : <path d="m15 18-6-6 6-6" />}
            </svg>
          </button>
        </div>

        {/* Main nav */}
        <nav className="flex-1 flex flex-col gap-1 p-3 overflow-y-auto overflow-x-hidden">
          {!collapsed && (
            <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-2"
              style={{ color: 'var(--color-text-muted)' }}>
              Menu
            </p>
          )}

          {NAV.map(item => {
            const isActive = item.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.to === '/'}
                title={collapsed ? item.label : undefined}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group relative no-underline"
                style={{
                  background: isActive
                    ? 'linear-gradient(135deg, color-mix(in srgb, var(--color-brand-500) 20%, transparent), color-mix(in srgb, var(--color-brand-700) 10%, transparent))'
                    : 'transparent',
                  color: isActive ? 'var(--color-brand-300)' : 'var(--color-text-secondary)',
                  border: `1px solid ${isActive ? 'var(--color-brand-800)' : 'transparent'}`,
                  textDecoration: 'none',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'var(--color-surface-3)';
                    e.currentTarget.style.color = 'var(--color-text-primary)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--color-text-secondary)';
                  }
                }}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full"
                    style={{ background: 'var(--color-brand-400)' }} />
                )}

                <span className="flex-shrink-0" style={{ color: isActive ? 'var(--color-brand-400)' : 'inherit' }}>
                  {item.icon}
                </span>

                {!collapsed && (
                  <>
                    <span className="text-sm font-medium whitespace-nowrap flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
                        style={{
                          background: isActive ? 'var(--color-brand-600)' : 'var(--color-surface-4)',
                          color: isActive ? 'white' : 'var(--color-text-muted)',
                        }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="p-3 flex-shrink-0" style={{ borderTop: '1px solid var(--color-surface-3)' }}>
          {BOTTOM_NAV.map(item => (
            <button
              key={item.id}
              title={item.label}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150"
              style={{
                color: 'var(--color-text-muted)',
                background: 'transparent',
                justifyContent: collapsed ? 'center' : 'flex-start',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-3)'; e.currentTarget.style.color = 'var(--color-text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}

          {/* User profile */}
          <div className="flex items-center gap-3 px-3 pt-3 mt-2"
            style={{
              borderTop: '1px solid var(--color-surface-3)',
              justifyContent: collapsed ? 'center' : 'flex-start',
            }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--color-brand-400), var(--color-brand-700))', color: 'white' }}>
              T
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold truncate" style={{ color: 'var(--color-text-primary)' }}>Team Lead</p>
                <p className="text-xs truncate" style={{ color: 'var(--color-text-muted)' }}>admin@taskflow.io</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
