import express from 'express';
import cors from 'cors';
import tasksRouter from './routes/tasks.js';
import projectsRouter from './routes/projects.js';
import teamRouter from './routes/team.js';
import authRouter from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/team', teamRouter);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
