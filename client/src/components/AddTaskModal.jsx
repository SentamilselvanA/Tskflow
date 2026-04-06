import { useState, useEffect, useRef } from 'react';

const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = [
  { id: 'todo', label: 'To Do' },
  { id: 'inprogress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
];

const PRIORITY_COLORS = {
  low:    { color: '#10b981', bg: 'color-mix(in srgb, #10b981 15%, transparent)' },
  medium: { color: '#f59e0b', bg: 'color-mix(in srgb, #f59e0b 15%, transparent)' },
  high:   { color: '#ef4444', bg: 'color-mix(in srgb, #ef4444 15%, transparent)' },
};

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: 'var(--color-text-muted)' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function inputStyle(focused) {
  return {
    background: 'var(--color-surface-3)',
    color: 'var(--color-text-primary)',
    border: `1px solid ${focused ? 'var(--color-brand-500)' : 'var(--color-surface-4)'}`,
    boxShadow: focused ? '0 0 0 3px color-mix(in srgb, var(--color-brand-500) 20%, transparent)' : 'none',
    outline: 'none',
    borderRadius: '12px',
    padding: '10px 14px',
    fontSize: '14px',
    width: '100%',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  };
}

export default function AddTaskModal({ isOpen, onClose, onAdd, defaultStatus = 'todo' }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [status, setStatus] = useState(defaultStatus);
  const [dueDate, setDueDate] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  const [focused, setFocused] = useState('');
  const [shake, setShake] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTitle(''); setDescription(''); setPriority('medium');
      setStatus(defaultStatus); setDueDate(''); setTagInput(''); setTags([]);
      setFocused('');
      setTimeout(() => titleRef.current?.focus(), 80);
    }
  }, [isOpen, defaultStatus]);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const addTag = () => {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
    if (t && !tags.includes(t)) setTags(prev => [...prev, t]);
    setTagInput('');
  };

  const handleTagKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); }
    if (e.key === 'Backspace' && !tagInput) setTags(prev => prev.slice(0, -1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      titleRef.current?.focus();
      return;
    }
    onAdd({ title: title.trim(), description: description.trim(), priority, status, dueDate, tags });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden"
        style={{
          background: 'var(--color-surface-1)',
          border: '1px solid var(--color-surface-3)',
          boxShadow: '0 32px 64px -12px rgba(0,0,0,0.8), var(--shadow-glow)',
          animation: 'modalIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div>
            <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
              New Task
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
              Add a task to your board
            </p>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-150"
            style={{ background: 'var(--color-surface-3)', color: 'var(--color-text-muted)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'color-mix(in srgb, #ef4444 20%, transparent)'; e.currentTarget.style.color = '#ef4444'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-surface-3)'; e.currentTarget.style.color = 'var(--color-text-muted)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="w-full h-px" style={{ background: 'var(--color-surface-3)' }} />

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
          {/* Title */}
          <Field label="Title *">
            <input
              ref={titleRef}
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              style={{
                ...inputStyle(focused === 'title'),
                animation: shake ? 'shake 0.4s ease' : 'none',
              }}
              onFocus={() => setFocused('title')}
              onBlur={() => setFocused('')}
            />
          </Field>

          {/* Description */}
          <Field label="Description">
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add details…"
              rows={2}
              style={{
                ...inputStyle(focused === 'desc'),
                resize: 'none',
                fontFamily: 'inherit',
              }}
              onFocus={() => setFocused('desc')}
              onBlur={() => setFocused('')}
            />
          </Field>

          {/* Priority + Status row */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Priority">
              <div className="flex gap-1.5">
                {PRIORITIES.map(p => {
                  const c = PRIORITY_COLORS[p];
                  const active = priority === p;
                  return (
                    <button type="button" key={p}
                      onClick={() => setPriority(p)}
                      className="flex-1 py-2 rounded-xl text-xs font-semibold capitalize transition-all duration-150"
                      style={{
                        background: active ? c.bg : 'var(--color-surface-3)',
                        color: active ? c.color : 'var(--color-text-muted)',
                        border: `1px solid ${active ? c.color + '66' : 'transparent'}`,
                      }}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Status">
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
                style={{
                  ...inputStyle(focused === 'status'),
                  paddingTop: '9px',
                  paddingBottom: '9px',
                  appearance: 'none',
                  cursor: 'pointer',
                }}
                onFocus={() => setFocused('status')}
                onBlur={() => setFocused('')}
              >
                {STATUSES.map(s => (
                  <option key={s.id} value={s.id} style={{ background: '#1e1e28' }}>
                    {s.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          {/* Due Date */}
          <Field label="Due Date">
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              style={{
                ...inputStyle(focused === 'due'),
                colorScheme: 'dark',
              }}
              onFocus={() => setFocused('due')}
              onBlur={() => setFocused('')}
            />
          </Field>

          {/* Tags */}
          <Field label="Tags">
            <div
              className="flex flex-wrap gap-1.5 px-3 py-2 rounded-xl min-h-[44px]"
              style={{
                background: 'var(--color-surface-3)',
                border: `1px solid ${focused === 'tags' ? 'var(--color-brand-500)' : 'var(--color-surface-4)'}`,
                boxShadow: focused === 'tags' ? '0 0 0 3px color-mix(in srgb, var(--color-brand-500) 20%, transparent)' : 'none',
                transition: 'border-color 0.15s, box-shadow 0.15s',
                cursor: 'text',
              }}
              onClick={() => document.getElementById('tag-input')?.focus()}
            >
              {tags.map(tag => (
                <span key={tag} className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ background: 'var(--color-brand-800)', color: 'var(--color-brand-300)' }}>
                  #{tag}
                  <button type="button" onClick={() => setTags(t => t.filter(x => x !== tag))}
                    className="opacity-60 hover:opacity-100 transition-opacity">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
              <input
                id="tag-input"
                type="text"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleTagKey}
                onBlur={() => { addTag(); setFocused(''); }}
                onFocus={() => setFocused('tags')}
                placeholder={tags.length === 0 ? 'Type tag, press Enter…' : ''}
                className="flex-1 min-w-20 bg-transparent text-xs outline-none"
                style={{ color: 'var(--color-text-primary)' }}
              />
            </div>
          </Field>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 mt-1"
            style={{
              background: 'linear-gradient(135deg, var(--color-brand-500), var(--color-brand-700))',
              color: 'white',
              boxShadow: 'var(--shadow-glow)',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
          >
            Create Task →
          </button>
        </form>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.92) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
}
