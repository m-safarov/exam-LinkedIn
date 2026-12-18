// OWNER: SHARED — Страница регистрации (/register): форма отправляет FormData в Server Action register.
'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { register } from '@/server/auth.server.actions';

// Страница создания аккаунта: регистрирует нового пользователя и открывает /feed
export default function RegisterPage() {
  const { user } = useAuth();
  const router = useRouter();
  // Ошибка от сервера (например "Email is already registered")
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Если пользователь вошёл в аккаунт — переводим его на /feed
  useEffect(() => {
    if (user) router.replace('/feed');
  }, [user, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const message = await register(new FormData(e.currentTarget));
    setSaving(false);
    setError(message ?? '');
  };

  return (
    <Card className="mx-auto my-8 max-w-[400px] gap-0 rounded-lg p-6 shadow-lg ring-0">
      <h1 className="text-3xl font-semibold text-black/90">Create account</h1>
      <form method="post" onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label htmlFor="firstName" className="font-normal text-black/60">
            First name
          </Label>
          <Input
            id="firstName"
            className="h-[40px] rounded-sm! border-gray-500! text-base! text-black/90"
            name="firstName"
            minLength={2}
            maxLength={50}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="lastName" className="font-normal text-black/60">
            Last name
          </Label>
          <Input
            id="lastName"
            className="h-[40px] rounded-sm! border-gray-500! text-base! text-black/90"
            name="lastName"
            minLength={2}
            maxLength={50}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="headline" className="font-normal text-black/60">
            Headline
          </Label>
          <Input
            id="headline"
            placeholder="e.g. Frontend Developer"
            className="h-[40px] rounded-sm! border-gray-500! text-base! text-black/90"
            name="headline"
            maxLength={100}
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="email" className="font-normal text-black/60">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            className="h-[40px] rounded-sm! border-gray-500! text-base! text-black/90"
            name="email"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <Label htmlFor="password" className="font-normal text-black/60">
            Password (min 6)
          </Label>
          <Input
            id="password"
            type="password"
            className="h-[40px] rounded-sm! border-gray-500! text-base! text-black/90"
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
          {saving ? 'Creating...' : 'Register'}
        </Button>
      </form>
      <p className="mt-6 text-center text-base text-black/90">
        Have an account?{' '}
        <Link href="/login" className="font-semibold text-[#0a66c2]! hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}
