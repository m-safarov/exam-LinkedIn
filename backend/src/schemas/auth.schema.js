// OWNER: SHARED — Zod-схемы валидации входящих данных для /api/auth/register и /api/auth/login.
import { z } from 'zod';

// Правила проверки тела запроса при регистрации:
// - firstName и lastName: строка 2–50 символов без пробелов по краям
// - email: корректный email, автоматически обрезается и переводится в нижний регистр
// - password: минимум 6 символов
// - headline: краткая должность/профиль (до 100 символов, необязательно)
export const registerSchema = z.object({
  firstName: z
    .string({ error: 'First name is required' })
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be at most 50 characters'),
  lastName: z
    .string({ error: 'Last name is required' })
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be at most 50 characters'),
  email: z
    .string({ error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
  password: z
    .string({ error: 'Password is required' })
    .min(6, 'Password must be at least 6 characters'),
  headline: z
    .string()
    .trim()
    .max(100, 'Headline must be at most 100 characters')
    .optional()
    .default(''),
});

// Правила проверки тела запроса при входе (email + password)
export const loginSchema = z.object({
  email: z
    .string({ error: 'Email is required' })
    .trim()
    .toLowerCase()
    .email('Invalid email address'),
  password: z
    .string({ error: 'Password is required' })
    .min(6, 'Password must be at least 6 characters'),
});
