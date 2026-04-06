import { useState, useMemo } from 'react';
import StatsBar from '../components/StatsBar';
import Column from '../components/Column';
import AddTaskModal from '../components/AddTaskModal';

const SEED_TASKS = [
  {
    id: '1',
    title: 'Design new landing page',
    description: 'Create a modern, conversion-optimised hero section with animated gradients.',
    priority: 'high',
    status: 'todo',
    dueDate: '2026-04-10',
    tags: ['design', 'marketing'],
  },
  {
    id: '2',
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing and deployment.',
    priority: 'medium',
    status: 'inprogress',
    dueDate: '2026-04-08',
    tags: ['devops'],
  },
  {
    id: '3',
    title: 'Write unit tests for auth module',
    description: 'Cover login, registration, and token refresh flows.',
    priority: 'high',
    status: 'inprogress',
    dueDate: '2026-04-07',
    tags: ['testing', 'backend'],
  },
  {
    id: '4',
    title: 'Migrate database schema',
    description: 'Run pending migrations and validate data integrity.',
    priority: 'high',
    status: 'todo',
    dueDate: '2026-04-12',
    tags: ['backend', 'database'],
  },
  {
    id: '5',
    title: 'Update API documentation',
    description: 'Sync Swagger docs with the latest endpoint changes.',
    priority: 'low',
    status: 'done',
    dueDate: '',
    tags: ['docs'],
  },
  {
    id: '6',
    title: 'Performance audit',
    description: 'Run Lighthouse and fix all issues reducing score below 90.',
    priority: 'medium',
    status: 'done',
    dueDate: '',
    tags: ['performance'],
  },
  {
    id: '7',
    title: 'Implement dark mode toggle',
    description: 'Add a user preference for theme switching with localStorage persistence.',
    priority: 'low',
    status: 'todo',
    dueDate: '2026-04-15',
    tags: ['frontend', 'ux'],
  },
];

const COLUMNS = [
  { id: 'todo',       title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done',       title: 'Done' },
];

const STATUS_CYCLE = { todo: 'done', inprogress: 'done', done: 'todo' };
let nextId = 100;

const PRIORITY_FILTERS = [
  { id: 'all',    label: 'All' },
  { id: 'high',   label: '🔴 High' },
  { id: 'medium', label: '🟡 Medium' },
  { id: 'low',    label: '🟢 Low' },
];

export default function Dashboard({ searchQuery }) {
  const [tasks, setTasks]               = useState(SEED_TASKS);
  const [modalOpen, setModalOpen]       = useState(false);
  const [modalStatus, setModalStatus]   = useState('todo');
  const [filterPriority, setFilterPriority] = useState('all');

  const filteredTasks = useMemo(() => {
    let t = tasks;
    if (searchQuery?.trim()) {
      const q = searchQuery.toLowerCase();
      t = t.filter(task =>
        task.title.toLowerCase().includes(q) ||
        task.description?.toLowerCase().includes(q) ||
        task.tags?.some(tag => tag.includes(q))
      );
    }
    if (filterPriority !== 'all') t = t.filter(task => task.priority === filterPriority);
    return t;
  }, [tasks, searchQuery, filterPriority]);

  const openModal  = (status = 'todo') => { setModalStatus(status); setModalOpen(true); };
  const addTask    = (data) => setTasks(prev => [...prev, { id: String(nextId++), ...data }]);
  const deleteTask = (id)   => setTasks(prev => prev.filter(t => t.id !== id));
  const moveTask   = (id, newStatus) => setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  const cycleStatus = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, status: STATUS_CYCLE[t.status] } : t));

  return (
    <div className="flex flex-col h-full">
      {/* Page heading */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--color-text-primary)' }}>
            My Board
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <button
          id="add-task-btn"
          onClick={() => openModal('todo')}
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
          New Task
        </button>
      </div>

      {/* Stats */}
      <StatsBar tasks={tasks} />

      {/* Priority filter pills */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {PRIORITY_FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilterPriority(f.id)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-150"
            style={{
              background: filterPriority === f.id ? 'var(--color-brand-600)' : 'var(--color-surface-2)',
              color:      filterPriority === f.id ? 'white' : 'var(--color-text-secondary)',
              border:     `1px solid ${filterPriority === f.id ? 'var(--color-brand-500)' : 'var(--color-surface-3)'}`,
            }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Kanban Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
        {COLUMNS.map(col => (
          <Column
            key={col.id}
            id={col.id}
            title={col.title}
            tasks={filteredTasks.filter(t => t.status === col.id)}
            onAddClick={() => openModal(col.id)}
            onDeleteTask={deleteTask}
            onMoveTask={moveTask}
            onStatusCycle={cycleStatus}
          />
        ))}
      </div>

      <AddTaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addTask}
        defaultStatus={modalStatus}
      />
    </div>
  );
}
