// OWNER: SHARED — Страница входа (/login): форма отправляет FormData в Server Action login.
'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import GuestSections from '@/components/layout/GuestSections';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { login } from '@/server/auth.server.actions';

// Страница авторизации: отправляет email и пароль на backend и открывает /feed
export default function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();
  // Ошибка от backend (например "Wrong email or password"), показывается над кнопкой
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  // Показана ли форма email/пароль вместо кнопок входа
  const [emailOpen, setEmailOpen] = useState(false);

  // Если пользователь вошёл в аккаунт — переводим его на /feed
  useEffect(() => {
    if (user) router.replace('/feed');
  }, [user, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const message = await login(new FormData(e.currentTarget));
    setSaving(false);
    setError(message ?? '');
  };

  return (
    <div data-guest className="overflow-x-clip bg-white">
      <section className="mx-auto grid max-w-[1160px] gap-8 px-4 pt-6 lg:grid-cols-[572px_1fr] lg:gap-12 lg:pt-[48px]">
        <div className="lg:pb-6">
          <h1 className="text-center text-[32px] leading-tight font-normal text-black/90 lg:max-w-[440px] lg:text-left lg:text-[48px] lg:leading-[60px]">
            Добро пожаловать в сообщество специалистов!
          </h1>
          <div className="mx-auto mt-6 max-w-[400px] lg:mx-0">
            {emailOpen ? (
              <form method="post" onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="email" className="font-normal text-black/60">
                    Адрес эл. почты
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    className="h-[52px] rounded-sm! border-gray-500! text-base! text-black/90"
                    name="email"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="password" className="font-normal text-black/60">
                    Пароль
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    className="h-[52px] rounded-sm! border-gray-500! text-base! text-black/90"
                    name="password"
                    minLength={6}
                    required
                  />
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <Button
                  type="submit"
                  className="h-[48px] rounded-full bg-[#0a66c2] font-semibold! hover:bg-[#004182]"
                  disabled={saving}
                >
                  Войти
                </Button>
              </form>
            ) : (
              <div className="flex flex-col gap-4">
                <Button
                  type="button"
                  className="relative h-[40px] rounded-full bg-[#1a73e8] text-sm! font-semibold! hover:bg-[#1765cc]"
                >
                  Продолжить с Google
                  <span className="absolute top-[2px] right-[2px] flex size-[36px] items-center justify-center rounded-full bg-white">
                    <img src="/icons/google.svg" alt="" className="size-[18px]" />
                  </span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-[44px] gap-3 rounded-full border-gray-700 font-semibold! text-black/75 hover:bg-gray-50"
                >
                  <img src="/icons/microsoft.svg" alt="" className="size-[18px]" />
                  Продолжить с помощью Майкрософт
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-[44px] rounded-full border-gray-700 font-semibold! text-black/75 hover:bg-gray-50"
                  onClick={() => setEmailOpen(true)}
                >
                  Войти с помощью адреса эл. почты
                </Button>
              </div>
            )}
            <p className="mt-6 text-center text-xs leading-normal text-black/60">
              Нажимая «Продолжить», чтобы присоединиться или выполнить вход, вы принимаете условия{' '}
              <a href="https://www.linkedin.com/legal/user-agreement" className="font-semibold text-[#0a66c2]! hover:underline">
                Пользовательского соглашения
              </a>,{' '}
              <a href="https://www.linkedin.com/legal/privacy-policy" className="font-semibold text-[#0a66c2]! hover:underline">
                Политики конфиденциальности
              </a> и{' '}
              <a href="https://www.linkedin.com/legal/cookie-policy" className="font-semibold text-[#0a66c2]! hover:underline">
                Политики использования файлов cookie
              </a> LinkedIn.
            </p>
            <p className="mt-8 text-center text-base text-black/90">
              Не зарегистрированы в LinkedIn?{' '}
              <Link href="/register" className="font-semibold text-[#0a66c2]! hover:underline">
                Присоединиться
              </Link>
            </p>
          </div>
        </div>
        <img src="/login-hero.svg" alt="" className="w-full lg:w-[700px] lg:max-w-none" />
      </section>
      <GuestSections />
    </div>
  );
}
