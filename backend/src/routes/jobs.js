// DEV 1 — Jobs. Пайваст дар app.js: /api/jobs
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(authMiddleware);

export default router;
