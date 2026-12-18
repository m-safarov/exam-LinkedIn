// SHARED 🔒 — пас аз оғоз бе гуфтан ба шарик иваз накунед.
// Express app: cors, express.json, ҳамаи 7 route ва errorHandler.
// Ҳар dev танҳо файли route/controller-и худро пур мекунад, ин файлро не.
import './env.js';

import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.js'; // SHARED
import usersRoutes from './routes/users.js'; // DEV 1
import connectionsRoutes from './routes/connections.js'; // DEV 1
import jobsRoutes from './routes/jobs.js'; // DEV 1
import postsRoutes from './routes/posts.js'; // DEV 2
import messagesRoutes from './routes/messages.js'; // DEV 2 → /api/conversations
import notificationsRoutes from './routes/notifications.js'; // DEV 2
import errorHandler from './middleware/errorHandler.js';
import httpLogger from './middleware/httpLogger.js';
import logger from './logger.js';
import { dataContext } from './utils/db.js';

const app = express();

app.use(httpLogger);
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json());
if (process.env.BLOB_READ_WRITE_TOKEN) app.use(dataContext);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/connections', connectionsRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/conversations', messagesRoutes);
app.use('/api/notifications', notificationsRoutes);

// Route ёфт нашуд → 404 бо ҳамон шакли хато
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`API: http://localhost:${PORT}/api`);
});
