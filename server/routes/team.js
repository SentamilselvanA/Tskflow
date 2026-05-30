import { Router } from 'express';

const router = Router();

const team = [
  { id: 1, name: 'Alex Rivera',  role: 'Frontend Lead',    avatar: 'AR', color: '#6366f1', tasks: 8,  status: 'online',  email: 'alex@taskflow.io',   skills: ['React', 'TypeScript', 'CSS'] },
  { id: 2, name: 'Beth Chen',    role: 'Backend Engineer', avatar: 'BC', color: '#ec4899', tasks: 5,  status: 'online',  email: 'beth@taskflow.io',   skills: ['Node.js', 'PostgreSQL', 'Redis'] },
  { id: 3, name: 'Carlos Diaz',  role: 'DevOps Engineer',  avatar: 'CD', color: '#14b8a6', tasks: 4,  status: 'away',    email: 'carlos@taskflow.io', skills: ['Docker', 'Kubernetes', 'CI/CD'] },
  { id: 4, name: 'Diana Kapoor', role: 'UI/UX Designer',   avatar: 'DK', color: '#f59e0b', tasks: 6,  status: 'online',  email: 'diana@taskflow.io',  skills: ['Figma', 'Prototyping', 'Research'] },
  { id: 5, name: 'Ethan Moore',  role: 'QA Engineer',      avatar: 'EM', color: '#8b5cf6', tasks: 3,  status: 'offline', email: 'ethan@taskflow.io',  skills: ['Selenium', 'Cypress', 'Jest'] },
  { id: 6, name: 'Fiona Walsh',  role: 'Product Manager',  avatar: 'FW', color: '#10b981', tasks: 10, status: 'online',  email: 'fiona@taskflow.io',  skills: ['Agile', 'Roadmaps', 'Analytics'] },
];

router.get('/', (req, res) => res.json(team));

export default router;
