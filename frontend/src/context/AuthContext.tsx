// OWNER: SHARED — AuthContext и AuthProvider: отдают текущего user всем компонентам и защищают приватные маршруты.
'use client';

import { createContext, useEffect, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { User } from '@/types';

// Страницы, доступные без авторизации (все остальные — защищённые)
const PUBLIC_ROUTES = ['/', '/login', '/register'];

// Описание всего, что доступно через useAuth() в любом компоненте
export interface AuthContextValue {
  user: User | null;
}

// Контекст авторизации (читается через хук src/hooks/useAuth.ts)
export const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  user: User | null;
  children: ReactNode;
}

// Провайдер: получает user из layout.tsx (сервер читает cookie) и редиректит гостей с приватных страниц на /login
export function AuthProvider({ user, children }: AuthProviderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isBlocked = !user && !PUBLIC_ROUTES.includes(pathname);

  useEffect(() => {
    if (isBlocked) router.replace('/login');
  }, [isBlocked, router]);

  return (
    <AuthContext.Provider value={{ user }}>
      {isBlocked ? (
        <main className="container">
          <p className="muted">Loading...</p>
        </main>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}
