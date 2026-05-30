import { Router } from 'express';

const router = Router();

const projects = [
  { id: 1, name: 'TaskFlow Redesign',    desc: 'Full UI/UX overhaul of the task management platform.',    color: '#6366f1', tasks: 12, done: 8,  members: ['A', 'B', 'C'] },
  { id: 2, name: 'API Gateway',          desc: 'Build a centralised API layer with rate limiting and auth.', color: '#ec4899', tasks: 7,  done: 2,  members: ['D', 'E'] },
  { id: 3, name: 'Mobile App',           desc: 'React Native app for iOS and Android.',                    color: '#14b8a6', tasks: 20, done: 5,  members: ['A', 'C', 'F'] },
  { id: 4, name: 'Analytics Dashboard',  desc: 'Real-time metrics and reporting suite.',                   color: '#f59e0b', tasks: 9,  done: 9,  members: ['B', 'D'] },
  { id: 5, name: 'Payment Integration',  desc: 'Stripe & PayPal checkout flow.',                           color: '#8b5cf6', tasks: 5,  done: 1,  members: ['E', 'F'] },
  { id: 6, name: 'Onboarding Flow',      desc: 'Step-by-step user onboarding wizard.',                     color: '#10b981', tasks: 6,  done: 6,  members: ['A', 'B'] },
];

router.get('/', (req, res) => res.json(projects));

export default router;
