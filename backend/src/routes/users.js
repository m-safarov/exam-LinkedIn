// DEV 1 — Profile, Search, Suggestions. Пайваст дар app.js: /api/users
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(authMiddleware);

export default router;
