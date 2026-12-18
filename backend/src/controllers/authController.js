// OWNER: SHARED — Контроллер аутентификации: только читает req, вызывает auth.service и шлёт res (без fs и логики).
import * as authService from '../services/auth.service.js';

// Обрабатывает POST /api/auth/register: передаёт проверенный req.body в сервис и возвращает 201
async function register(req, res) {
  const result = await authService.register(req.body);
  res.status(201).json(result);
}

// Обрабатывает POST /api/auth/login: передаёт email/password в сервис и возвращает 200 с токеном
async function login(req, res) {
  const result = await authService.login(req.body);
  res.status(200).json(result);
}

// Обрабатывает GET /api/auth/me: берёт id из authMiddleware (req.user.id) и возвращает профиль юзера
async function me(req, res) {
  const user = await authService.getMe(req.user.id);
  res.status(200).json(user);
}

// Re-export toPublicUser оставлен для совместимости с другими контроллерами (например usersController)
export { register, login, me };
export { toPublicUser } from '../services/auth.service.js';
