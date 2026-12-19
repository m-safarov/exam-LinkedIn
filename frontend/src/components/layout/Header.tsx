// OWNER: SHARED — Верхняя навигация: логотип, поиск людей, ссылки разделов, NotificationBadge и меню профиля.
'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  House,
  Laptop,
  LogOut,
  MessageCircleMore,
  Moon,
  Newspaper,
  Puzzle,
  Rocket,
  Search,
  SquarePlay,
  Sun,
  Users,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import NotificationBadge from '@/components/notifications/NotificationBadge';
import RecentList from '@/components/search/RecentList';
import SelectLanguage from '@/components/layout/SelectLanguage';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { logout } from '@/server/auth.server.actions';
import { getRecent, removeRecent, saveRecent } from '@/server/users.server.actions';
import type { User } from '@/types';

// Список пунктов меню для авторизованного пользователя
const NAV_LINKS = [
  { href: '/feed', label: 'feed', icon: House },
  { href: '/network', label: 'network', icon: Users },
  { href: '/jobs', label: 'jobs', icon: BriefcaseBusiness },
  { href: '/messages', label: 'messages', icon: MessageCircleMore },
  { href: '/notifications', label: 'notifications', icon: Bell },
];

// Пункты меню для гостя
const GUEST_LINKS = [
  { label: 'explore', icon: Rocket, href: 'https://www.linkedin.com/top-content/' },
  { label: 'people', icon: Users, href: 'https://www.linkedin.com/pub/dir/+/+' },
  { label: 'learning', icon: SquarePlay, href: 'https://www.linkedin.com/learning/' },
  { label: 'jobs', icon: BriefcaseBusiness, href: 'https://www.linkedin.com/jobs' },
  { label: 'games', icon: Puzzle, href: 'https://www.linkedin.com/games' },
  { label: 'app', icon: Laptop, href: 'https://members.linkedin.com/apps' },
];

interface ProfileMenuProps {
  user: User;
  dark: boolean;
}

function ProfileMenu({ user, dark }: ProfileMenuProps) {
  const t = useTranslations('Nav');
  const router = useRouter();
  // Открыто ли выпадающее меню под аватаркой
  const [menuOpen, setMenuOpen] = useState(false);

  // Выход из аккаунта: закрываем меню, удаляем cookie с токеном и перекидываем на /login
  const onLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.push('/login');
  };

  // Тема меняется так же, как язык: cookie и обновление страницы
  const onTheme = () => {
    document.cookie = `theme=${dark ? 'light' : 'dark'}; path=/`;
    router.refresh();
  };

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false);
      }}
    >
      <Button
        type="button"
        variant="ghost"
        aria-label={t('me')}
        aria-expanded={menuOpen}
        className="h-13 w-9 flex-col gap-0.5 rounded-none p-0 text-xs! text-black/60 hover:bg-transparent hover:text-[#0a66c2] sm:w-12 md:h-[60px] lg:w-16"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="[&_[data-slot=avatar]]:size-6 [&_[data-slot=avatar-fallback]]:text-xs">
          <ProfileAvatar user={user} size="sm" />
        </span>
        <span className="hidden items-center lg:flex">
          {t('me')}
          <ChevronDown className={`size-4 motion-safe:transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
        </span>
      </Button>
      {menuOpen && (
        <Card className="absolute top-full right-0 z-20 mt-1 max-h-[75dvh] w-[296px] max-w-[90vw] gap-0 overflow-y-auto rounded-lg border border-gray-300 p-4 shadow-lg ring-0">
          <div className="flex items-center gap-3">
            <ProfileAvatar user={user} size="sm" />
            <div className="min-w-0 wrap-anywhere">
              <p className="text-base font-semibold text-black/90">{user.firstName} {user.lastName}</p>
              {user.headline && <p className="line-clamp-2 text-sm text-black/60">{user.headline}</p>}
              {user.location && <p className="mt-1 text-xs text-slate-600">{user.location}</p>}
            </div>
          </div>
          <Button asChild variant="outline" className="mt-3 w-full h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50">
            <Link href={`/profile/${user.id}`} onClick={() => setMenuOpen(false)}>{t('myProfile')}</Link>
          </Button>
          <div className="my-3 grid gap-1 border-y-[1px] border-slate-200 py-2 [&>a]:flex [&>a]:items-center [&>a]:gap-3 [&>a]:rounded-lg [&>a]:p-2 [&>a:hover]:bg-blue-50 [&_svg]:size-4">
            <Link href={`/profile/${user.id}#activity`} onClick={() => setMenuOpen(false)}><Newspaper /> {t('myActivity')}</Link>
            <Link href="/network" onClick={() => setMenuOpen(false)}><Users /> {t('myNetwork')}</Link>
            <Link href="/jobs" onClick={() => setMenuOpen(false)}><BriefcaseBusiness /> {t('jobs')}</Link>
          </div>
          <Button type="button" variant="ghost" className="h-10 w-full justify-start gap-3 text-sm!" onClick={onTheme}>
            {dark ? <Sun /> : <Moon />} {dark ? t('lightMode') : t('darkMode')}
          </Button>
          <Button type="button" variant="ghost" className="h-10 w-full justify-start gap-3 text-sm!" onClick={onLogout}>
            <LogOut /> {t('logout')}
          </Button>
        </Card>
      )}
    </div>
  );
}

// Общая шапка сайта: для гостя показывает Login/Register, для вошедшего — поиск, навигацию и аватар-меню
interface HeaderProps {
  dark: boolean;
}

export default function Header({ dark }: HeaderProps) {
  const t = useTranslations('Nav');
  const { user } = useAuth();
  // Текущий URL, чтобы подсвечивать активную вкладку классом active
  const pathname = usePathname();
  const router = useRouter();
  // Текст в поле поиска
  const [query, setQuery] = useState('');
  // Последние поисковые запросы
  const [recent, setRecent] = useState<string[]>([]);
  // Страница, с которой начали поиск
  const [from, setFrom] = useState('/feed');

  // Через 1 секунду после ввода ищем и запоминаем запрос; новая буква сбрасывает таймер
  useEffect(() => {
    const q = query.trim();
    if (!q) return;

    const timer = setTimeout(async () => {
      const page = window.location.pathname + window.location.search;
      if (!page.startsWith('/search')) setFrom(page);
      router.push(`/search?q=${encodeURIComponent(q)}`);
      setRecent(await saveRecent('people', q));
    }, 1000);

    return () => clearTimeout(timer);
  }, [query, router]);

  // Ввод текста; если поле очистили на /search — возвращаемся на прежнюю страницу
  const onType = (value: string) => {
    setQuery(value);
    if (!value && pathname === '/search') router.replace(from);
  };

  // Поле в фокусе: загружаем последние запросы
  const onSearchFocus = async () => {
    setRecent(await getRecent('people'));
  };

  // Удаляем один запрос из списка
  const onRemoveRecent = async (value: string) => {
    setRecent(await removeRecent('people', value));
  };

  return (
    <header className="sticky top-0 z-30 border-b-[1px] border-gray-200 bg-white">
      <div className={`mx-auto flex max-w-[1128px] flex-wrap items-center px-3 sm:px-4 md:flex-nowrap ${user ? 'gap-x-0 sm:gap-x-2' : 'gap-x-2 py-3 lg:py-4'}`}>
        <Link href={user ? '/feed' : '/login'} className="shrink-0">
          {user ? (
            <img src="/linkedin-icon.svg" alt="LinkedIn" className="size-[34px]" />
          ) : (
            <>
              <img src="/linkedin-icon.svg" alt="LinkedIn" className="size-[34px] sm:hidden" />
              <img src="/linkedin-logo.svg" alt="LinkedIn" className="hidden w-[116px] shrink-0 sm:block" />
            </>
          )}
        </Link>

        {user ? (
          <>
            <form onSubmit={(e) => e.preventDefault()} className="group relative order-last basis-full pb-2 md:order-none md:w-[252px] md:basis-auto md:pb-0 lg:w-[300px]">
              <Label className="sr-only" htmlFor="people-search">{t('searchPeople')}</Label>
              <Search className="pointer-events-none absolute top-3 left-3.5 size-[16px] text-black/60" />
              <Input
                id="people-search"
                type="search"
                className="h-10 rounded-full! border-slate-200! bg-slate-50 pl-10! text-base! focus-visible:border-[#0a66c2]! focus-visible:bg-white focus-visible:ring-blue-100 md:text-sm!"
                placeholder={t('searchPeople')}
                value={query}
                onChange={(e) => onType(e.target.value)}
                onFocus={onSearchFocus}
              />
              {!query && recent.length > 0 && (
                <RecentList recent={recent} onSelect={onType} onRemove={onRemoveRecent} />
              )}
            </form>

            <nav className="ml-auto flex flex-1 justify-evenly sm:flex-none">
              {NAV_LINKS.map((el) => (
                <Link
                  key={el.href}
                  href={el.href}
                  aria-label={t(el.label)}
                  aria-current={pathname.startsWith(el.href) ? 'page' : undefined}
                  className={`relative flex h-13 flex-1 flex-col items-center justify-center gap-0.5 border-b-2 text-xs sm:min-w-12 md:h-[60px] lg:min-w-[84px] ${
                    pathname.startsWith(el.href)
                      ? 'border-[#0a66c2] font-semibold text-[#0a66c2]!'
                      : 'border-transparent text-black/60! hover:text-[#0a66c2]!'
                  }`}
                >
                  <el.icon className="size-[22px]" />
                  <span className="hidden lg:block">{t(el.label)}</span>
                  {/* Счётчик непрочитанных уведомлений рядом с Notifications (реализует Dev 2) */}
                  {el.href === '/notifications' && <NotificationBadge />}
                </Link>
              ))}
            </nav>

            <SelectLanguage />
            <ProfileMenu key={pathname} user={user} dark={dark} />
          </>
        ) : (
          <>
            <nav className="ml-auto hidden items-center gap-1 lg:flex">
              {GUEST_LINKS.map((el) => (
                <a
                  key={el.label}
                  href={el.href}
                  className="flex flex-col items-center gap-1 px-3 text-xs font-medium whitespace-nowrap text-black/60! hover:text-[#0a66c2]!"
                >
                  <el.icon className="size-5" />
                  {t(el.label)}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-1 sm:gap-3 lg:ml-4 lg:border-l-[1px] lg:border-gray-200 lg:pl-5">
              <SelectLanguage />
              <Button
                asChild
                variant="ghost"
                className="h-10 rounded-full px-2 text-sm! font-semibold! text-[#0a66c2]! hover:bg-blue-50 sm:px-4"
              >
                <Link href="/register">{t('joinNow')}</Link>
              </Button>
              <Button
                asChild
                className="text-sm! h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
              >
                <Link href="/login">{t('signIn')}</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
