// DEV 1 — Network. Пайваст дар app.js: /api/connections
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(authMiddleware);

export default router;
