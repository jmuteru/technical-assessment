import express from 'express';
import cors from 'cors';
import usersRouter from './routes/users.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/v1', usersRouter);//versioning

// handle all errors globally
app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Internal Server Error' });
});

export default app;
