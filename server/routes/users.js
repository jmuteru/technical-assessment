import { Router } from 'express';
import { getUsers, addUser } from '../services/userService.js';

const router = Router();

// fetch all users
router.get('/list-users', (req, res) => {
  res.json(getUsers());
});

// add a new user
router.post('/add-user', (req, res) => {
  const { name, email } = req.body;
  try {
    const user = addUser(name, email);
    res.status(201).json(user);
  } catch (e) {
    res.status(e.statusCode || 400).json({ error: e.message });
  }
});

export default router;
