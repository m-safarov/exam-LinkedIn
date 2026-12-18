// OWNER: SHARED — Хук useAuth для удобного доступа к состоянию авторизации из любого компонента.
'use client';

import { useContext } from 'react';
import { AuthContext } from '@/context/AuthContext';

// Возвращает { user } из AuthContext. Вход, регистрация и выход — в src/server/auth.server.actions.ts.
// Если случайно вызвать вне <AuthProvider>, сразу бросает понятную ошибку.
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
