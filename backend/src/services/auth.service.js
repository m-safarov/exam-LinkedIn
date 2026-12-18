// OWNER: SHARED — Сервис аутентификации: вся бизнес-логика и работа с users.json (без req и res).
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { readData, writeData, nextId } from '../utils/db.js';

// Создаёт объект Error с полем status (Express 5 сам передаст его в errorHandler → res.status(status))
function createHttpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// Подписывает JWT-токен с id пользователя на 7 дней (секрет берётся из process.env.JWT_SECRET)
function createToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// Убирает passwordHash из объекта пользователя, чтобы хеш пароля никогда не уходил на клиент
export function toPublicUser(user) {
  // eslint-disable-next-line no-unused-vars
  const { passwordHash, ...rest } = user;
  return rest;
}

// Регистрирует нового пользователя: проверяет дубликат email, хеширует пароль, пишет в users.json и выдаёт токен
export async function register({ firstName, lastName, email, password, headline = '' }) {
  const users = await readData('users');
  const normalizedEmail = String(email).trim().toLowerCase();

  if (users.some((u) => u.email === normalizedEmail)) {
    throw createHttpError('Email is already registered', 400);
  }

  // Храним не сам пароль, а его bcrypt-хеш (salt rounds = 10)
  const user = {
    id: nextId(users),
    firstName: String(firstName).trim(),
    lastName: String(lastName).trim(),
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(String(password), 10),
    headline: String(headline).trim(),
    location: '',
    about: '',
    avatarUrl: '',
    coverUrl: '',
    experience: [],
    education: [],
    skills: [],
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeData('users', users);

  return { token: createToken(user.id), user: toPublicUser(user) };
}

// Вход в аккаунт: ищет пользователя по email, сверяет пароль через bcrypt.compare и возвращает токен
export async function login({ email, password }) {
  const users = await readData('users');
  const normalizedEmail = String(email).trim().toLowerCase();
  const user = users.find((u) => u.email === normalizedEmail);
  const ok = user && (await bcrypt.compare(String(password), user.passwordHash));

  if (!ok) {
    throw createHttpError('Wrong email or password', 401);
  }

  return { token: createToken(user.id), user: toPublicUser(user) };
}

// Ищет пользователя по id из токена и возвращает его публичные данные (без passwordHash)
export async function getMe(userId) {
  const users = await readData('users');
  const user = users.find((u) => u.id === userId);
  if (!user) {
    throw createHttpError('User not found', 404);
  }
  return toPublicUser(user);
}
