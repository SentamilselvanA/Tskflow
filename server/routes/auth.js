import { Router } from 'express';

const router = Router();

// In-memory user store (replace with a DB in production)
const users = [];

router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields are required.' });
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already registered.' });

  const user = { id: String(users.length + 1), name, email };
  users.push({ ...user, password }); // store password as-is (hash in production)
  res.status(201).json({ user });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required.' });

  const found = users.find(u => u.email === email && u.password === password);
  if (!found) return res.status(401).json({ error: 'Invalid email or password.' });

  const { password: _, ...user } = found;
  res.json({ user });
});

export default router;
