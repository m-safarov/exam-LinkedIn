// OWNER: SHARED — Главная страница "/": перенаправляет на /feed (если вошёл) или на /login (если гость).
import { redirect } from 'next/navigation';
import { getMe } from '@/server/auth.server.actions';

export default async function HomePage() {
  const user = await getMe();

  redirect(user ? '/feed' : '/login');
}
