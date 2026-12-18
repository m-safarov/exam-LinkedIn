// OWNER: SHARED — Маршруты аутентификации (/api/auth): связывает URL с middleware и контроллером.
import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import validate from '../middleware/validate.js';
import { registerSchema, loginSchema } from '../schemas/auth.schema.js';
import { register, login, me } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/register — сначала validate проверяет req.body по registerSchema, затем вызывается register
router.post('/register', validate(registerSchema), register);

// POST /api/auth/login — сначала validate проверяет req.body по loginSchema, затем вызывается login
router.post('/login', validate(loginSchema), login);

// GET /api/auth/me — сначала authMiddleware проверяет Bearer-токен и кладёт req.user.id, затем вызывается me
router.get('/me', authMiddleware, me);

export default router;
