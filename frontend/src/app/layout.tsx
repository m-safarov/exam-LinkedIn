// OWNER: SHARED — Главный layout приложения: оборачивает все страницы в AuthProvider и показывает Header.

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { AuthProvider } from '@/context/AuthContext';
import Header from '@/components/layout/Header';
import { getMe } from '@/server/auth.server.actions';
import '@/app/globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


// Метаданные вкладки браузера (title и description) для всего сайта
export const metadata: Metadata = {
  title: 'LinkedIn',
  description: 'LinkedIn clone — team project',
};

// Корневой компонент Next.js: рендерится один раз вокруг любой текущей страницы (children)
export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getMe();
  const locale = await getLocale();

  return (
    <html lang={locale === 'tj' ? 'tg' : locale} className={cn("font-sans", geist.variable)}>
      <body>
        {/* AuthProvider даёт доступ к user в любом компоненте внутри */}
        <NextIntlClientProvider>
          <AuthProvider user={user}>
            {/* Шапка видна на всех страницах */}
            <Header />
            {/* Сюда Next.js подставляет активную страницу (/login, /feed, /jobs и т.д.) */}
            <main className="container has-[[data-guest]]:max-w-none! has-[[data-guest]]:p-0!">{children}</main>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
