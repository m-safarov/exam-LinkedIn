// OWNER: SHARED — Server Actions авторизации (/api/auth/*): вход, регистрация, выход, текущий user.
'use server';

import { cookies } from 'next/headers';
import { api, TOKEN_KEY } from '@/lib/api';
import type { User } from '@/types';

// Формат ответа backend при успешном входе или регистрации
interface AuthResponse {
  token: string;
  user: User;
}

// Сохраняет JWT в httpOnly cookie на 7 дней (столько же живёт сам токен)
async function saveToken(token: string) {
  const store = await cookies();
  store.set(TOKEN_KEY, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7,
  });
}

// POST /api/auth/login — возвращает текст ошибки, если вход не удался
export async function login(formData: FormData) {
  try {
    const data = await api.post<AuthResponse>('/auth/login', {
      email: formData.get('email'),
      password: formData.get('password'),
    });
    await saveToken(data.token);
  } catch (error) {
    return (error as Error).message;
  }
}

// POST /api/auth/register — возвращает текст ошибки, если регистрация не удалась
export async function register(formData: FormData) {
  try {
    const data = await api.post<AuthResponse>('/auth/register', {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      headline: formData.get('headline'),
      email: formData.get('email'),
      password: formData.get('password'),
    });
    await saveToken(data.token);
  } catch (error) {
    return (error as Error).message;
  }
}

// Выход: удаляет cookie с токеном и последние запросы поиска
export async function logout() {
  const store = await cookies();
  store.delete(TOKEN_KEY);
  store.delete('recent-people');
  store.delete('recent-jobs');
}

// GET /api/auth/me — текущий пользователь или null для гостя
export async function getMe() {
  const store = await cookies();
  if (!store.has(TOKEN_KEY)) return null;

  try {
    return await api.get<User>('/auth/me');
  } catch {
    return null;
  }
}
