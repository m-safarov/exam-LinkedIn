// OWNER: SHARED — Страница входа (/login): форма отправляет FormData в Server Action login.
import GuestSections from '@/components/layout/GuestSections';
import { login } from '@/server/auth.server.actions';

export default function LoginPage() {
  return (
    <div data-guest className="overflow-x-clip bg-white">
      <GuestSections mode="login" action={login} />
    </div>
  );
}
