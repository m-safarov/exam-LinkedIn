// OWNER: SHARED — Верхняя навигация: логотип, поиск людей, ссылки разделов, NotificationBadge и меню профиля.
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  Clock,
  House,
  Laptop,
  MessageCircleMore,
  Puzzle,
  Rocket,
  Search,
  SquarePlay,
  Users,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import NotificationBadge from '@/components/notifications/NotificationBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { logout } from '@/server/auth.server.actions';
import { getRecent, saveRecent } from '@/server/users.server.actions';

// Список пунктов меню для авторизованного пользователя
const NAV_LINKS = [
  { href: '/feed', label: 'Feed', icon: House },
  { href: '/network', label: 'Network', icon: Users },
  { href: '/jobs', label: 'Jobs', icon: BriefcaseBusiness },
  { href: '/messages', label: 'Messages', icon: MessageCircleMore },
  { href: '/notifications', label: 'Notifications', icon: Bell },
];

// Пункты меню для гостя
const GUEST_LINKS = [
  { label: 'Популярный контент', icon: Rocket, href: 'https://www.linkedin.com/top-content/', filled: true },
  { label: 'Люди', icon: Users, href: 'https://www.linkedin.com/pub/dir/+/+', filled: true },
  { label: 'LinkedIn Learning', icon: SquarePlay, href: 'https://www.linkedin.com/learning/', filled: false },
  { label: 'Вакансии', icon: BriefcaseBusiness, href: 'https://www.linkedin.com/jobs', filled: true },
  { label: 'Игры', icon: Puzzle, href: 'https://www.linkedin.com/games', filled: true },
  { label: 'Загрузить приложение', icon: Laptop, href: 'https://members.linkedin.com/apps', filled: false },
];

// Общая шапка сайта: для гостя показывает Login/Register, для вошедшего — поиск, навигацию и аватар-меню
export default function Header() {
  const { user } = useAuth();
  // Текущий URL, чтобы подсвечивать активную вкладку классом active
  const pathname = usePathname();
  const router = useRouter();
  // Текст в поле поиска
  const [query, setQuery] = useState('');
  // Последние поисковые запросы
  const [recent, setRecent] = useState<string[]>([]);
  // Открыто ли выпадающее меню под аватаркой
  const [menuOpen, setMenuOpen] = useState(false);

  // Через 1 секунду после ввода ищем и запоминаем запрос; новая буква сбрасывает таймер
  useEffect(() => {
    const q = query.trim();
    if (!q) return;

    const timer = setTimeout(async () => {
      router.push(`/search?q=${encodeURIComponent(q)}`);
      setRecent(await saveRecent(q));
    }, 1000);

    return () => clearTimeout(timer);
  }, [query, router]);

  // Ввод текста; если поле очистили на /search — убираем старые результаты
  const onType = (value: string) => {
    setQuery(value);
    if (!value && pathname === '/search') router.replace('/search');
  };

  // Поле в фокусе: загружаем последние запросы
  const onSearchFocus = async () => {
    setRecent(await getRecent());
  };

  // Выход из аккаунта: закрываем меню, удаляем cookie с токеном и перекидываем на /login
  const onLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.push('/login');
  };

  return (
    <header className={user ? 'sticky top-0 z-10 border-b border-gray-300 bg-white' : 'sticky top-0 z-10 bg-white py-3 lg:py-5'}>
      <div className={`mx-auto flex ${user ? 'max-w-[1128px]' : 'max-w-[1160px]'} flex-wrap items-center gap-x-2 px-4 md:flex-nowrap`}>
        <Link href={user ? '/feed' : '/login'} className="shrink-0">
          {user ? (
            <img src="/linkedin-icon.svg" alt="LinkedIn" className="size-[34px]" />
          ) : (
            <>
              <img src="/linkedin-icon.svg" alt="LinkedIn" className="size-[26px] lg:hidden" />
              <img src="/linkedin-logo.svg" alt="LinkedIn" className="hidden w-[102px] lg:block" />
            </>
          )}
        </Link>

        {user ? (
          <>
            <form onSubmit={(e) => e.preventDefault()} className="group relative order-last basis-full pb-2 md:order-none md:w-[200px] md:basis-auto md:pb-0 lg:w-[280px]">
              <Search className="absolute top-[10px] left-[12px] size-[16px] text-black/60" />
              <Input
                type="search"
                className="h-[36px] rounded-sm! border-0! bg-[#edf3f8] pl-[36px]! text-sm!"
                placeholder="Search people"
                value={query}
                onChange={(e) => onType(e.target.value)}
                onFocus={onSearchFocus}
              />
              {!query && recent.length > 0 && (
                <div className="absolute inset-x-0 top-[40px] hidden flex-col rounded-lg border border-gray-300 bg-white p-2 shadow-lg group-focus-within:flex">
                  <p className="px-2 py-1 text-sm font-semibold">Recent</p>
                  {recent.map((el) => (
                    <Button key={el} type="button" variant="ghost" className="justify-start" onClick={() => onType(el)}>
                      <Clock />
                      <span className="truncate">{el}</span>
                    </Button>
                  ))}
                </div>
              )}
            </form>

            <nav className="ml-auto flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-label={link.label}
                  className={`relative flex h-[52px] flex-col items-center justify-center border-b-2 px-2 text-xs lg:min-w-[80px] ${
                    pathname.startsWith(link.href)
                      ? 'border-black text-black/90!'
                      : 'border-transparent text-black/60! hover:text-black/90!'
                  }`}
                >
                  <link.icon className="size-[24px]" />
                  <span className="hidden lg:block">{link.label}</span>
                  {/* Счётчик непрочитанных уведомлений рядом с Notifications (реализует Dev 2) */}
                  {link.href === '/notifications' && <NotificationBadge />}
                </Link>
              ))}
            </nav>

            <div className="profile-menu">
              <Button
                type="button"
                variant="ghost"
                aria-label="Me"
                className="h-[52px] flex-col gap-0 rounded-none px-2 text-xs! text-black/60 hover:bg-transparent hover:text-black/90 lg:min-w-[80px]"
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span className="flex size-[24px] items-center justify-center overflow-hidden rounded-full bg-[#56687a] font-semibold text-white">
                  {user.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.avatarUrl} alt="" className="size-full object-cover" />
                  ) : (
                    // Если фото нет — показываем первую букву имени
                    user.firstName.charAt(0).toUpperCase()
                  )}
                </span>
                <span className="hidden items-center lg:flex">
                  Me
                  <ChevronDown className="size-[16px]" />
                </span>
              </Button>
              {menuOpen && (
                <div className="dropdown">
                  <p className="dropdown-name">
                    {user.firstName} {user.lastName}
                  </p>
                  <Link href={`/profile/${user.id}`} onClick={() => setMenuOpen(false)}>
                    My profile
                  </Link>
                  <Button type="button" variant="ghost" className="h-auto justify-start" onClick={onLogout}>
                    Logout
                  </Button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <nav className="ml-auto hidden lg:flex">
              {GUEST_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex min-w-[64px] flex-col items-center px-2 text-xs whitespace-nowrap text-black/60! hover:text-black/90!"
                >
                  <link.icon className={link.filled ? 'size-[24px] fill-current' : 'size-[24px]'} />
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-1 lg:ml-3 lg:gap-2">
              <Button
                asChild
                variant="ghost"
                className="h-[40px] rounded-full px-2 text-base font-semibold text-[#0a66c2]! hover:bg-blue-50 lg:h-[48px] lg:border-[#0a66c2] lg:px-[23px]"
              >
                <Link href="/register">Присоединиться</Link>
              </Button>
              <Button
                asChild
                className="h-[40px] rounded-full bg-[#0a66c2] px-4 text-base font-semibold text-white! hover:bg-[#004182] lg:h-[48px] lg:px-6"
              >
                <Link href="/login">Войти</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
