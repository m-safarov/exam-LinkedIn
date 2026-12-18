// OWNER: SHARED — Страница регистрации (/register): форма (react-hook-form) вызывает Server Action register.
import GuestSections from '@/components/layout/GuestSections';
import { register } from '@/server/auth.server.actions';

export default function RegisterPage() {
  return (
    <div data-guest className="overflow-x-clip bg-white">
      <GuestSections mode="register" action={register} />
    </div>
  );
}
