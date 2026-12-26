import cors from 'cors';
import express from 'express';
import { errorHandler, routeNotFound } from './middleware/errors.js';
import { requestLog } from './middleware/requestLog.js';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLog);

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

app.use(routeNotFound);
app.use(errorHandler);

export default app;
