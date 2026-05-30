import { Router } from 'express';

const router = Router();

let tasks = [
  { id: '1', title: 'Design new landing page', description: 'Create a modern, conversion-optimised hero section with animated gradients.', priority: 'high', status: 'todo', dueDate: '2026-04-10', tags: ['design', 'marketing'] },
  { id: '2', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment.', priority: 'medium', status: 'inprogress', dueDate: '2026-04-08', tags: ['devops'] },
  { id: '3', title: 'Write unit tests for auth module', description: 'Cover login, registration, and token refresh flows.', priority: 'high', status: 'inprogress', dueDate: '2026-04-07', tags: ['testing', 'backend'] },
  { id: '4', title: 'Migrate database schema', description: 'Run pending migrations and validate data integrity.', priority: 'high', status: 'todo', dueDate: '2026-04-12', tags: ['backend', 'database'] },
  { id: '5', title: 'Update API documentation', description: 'Sync Swagger docs with the latest endpoint changes.', priority: 'low', status: 'done', dueDate: '', tags: ['docs'] },
  { id: '6', title: 'Performance audit', description: 'Run Lighthouse and fix all issues reducing score below 90.', priority: 'medium', status: 'done', dueDate: '', tags: ['performance'] },
  { id: '7', title: 'Implement dark mode toggle', description: 'Add a user preference for theme switching with localStorage persistence.', priority: 'low', status: 'todo', dueDate: '2026-04-15', tags: ['frontend', 'ux'] },
];

let nextId = 100;

router.get('/', (req, res) => res.json(tasks));

router.post('/', (req, res) => {
  const task = { id: String(nextId++), ...req.body };
  tasks.push(task);
  res.status(201).json(task);
});

router.patch('/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  tasks[idx] = { ...tasks[idx], ...req.body };
  res.json(tasks[idx]);
});

router.delete('/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(idx, 1);
  res.status(204).end();
});

export default router;
