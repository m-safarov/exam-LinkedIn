// OWNER: SHARED — Қисмҳои поёни саҳифаи меҳмон (/login) ва footer.
'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import PillSection, { type SectionLink } from '@/components/layout/PillSection';
import { Button } from '@/components/ui/button';
import type { AuthInput } from '@/types';

const TOPICS: SectionLink[] = [
  { label: 'Career', href: 'https://www.linkedin.com/top-content/career/' },
  { label: 'Productivity', href: 'https://www.linkedin.com/top-content/productivity/' },
  { label: 'Finance', href: 'https://www.linkedin.com/top-content/finance/' },
  { label: 'Soft Skills & Emotional Intelligence', href: 'https://www.linkedin.com/top-content/soft-skills-emotional-intelligence/' },
  { label: 'Project Management', href: 'https://www.linkedin.com/top-content/project-management/' },
  { label: 'Education', href: 'https://www.linkedin.com/top-content/education/' },
  { label: 'Technology', href: 'https://www.linkedin.com/top-content/technology/' },
  { label: 'Leadership', href: 'https://www.linkedin.com/top-content/leadership/' },
  { label: 'Ecommerce', href: 'https://www.linkedin.com/top-content/ecommerce/' },
];

const JOBS = [
  'Engineering',
  'Business development',
  'Finance',
  'Administrative assistance',
  'Retail',
  'Customer service',
  'Operations',
  'Information technology',
  'Marketing',
  'Human resources',
  'Healthcare',
  'Sales',
  'Program and project management',
  'Accounting',
  'Art and design',
  'Community and social services',
  'Consulting',
  'Education',
  'Entrepreneurship',
  'Legal',
  'Media and communications',
  'Military and protective services',
  'Product management',
  'Purchasing',
  'Quality assurance',
  'Real estate',
  'Research',
  'Support',
  'Administration',
].map((el) => ({ label: el, href: `https://www.linkedin.com/jobs/search?keywords=${encodeURIComponent(el)}` }));

const PRODUCTS: SectionLink[] = [
  { label: 'E-commerce platforms', href: 'https://www.linkedin.com/products/categories/e-commerce-platforms' },
  { label: 'Customer relationship management', href: 'https://www.linkedin.com/products/categories/customer-relationship-management-software' },
  { label: 'Human resources software', href: 'https://www.linkedin.com/products/categories/human-resources-management-systems' },
  { label: 'Recruiting software', href: 'https://www.linkedin.com/products/categories/recruiting-software' },
  { label: 'Sales intelligence', href: 'https://www.linkedin.com/products/categories/sales-intelligence-software' },
  { label: 'Project management software', href: 'https://www.linkedin.com/products/categories/project-management-software' },
  { label: 'Help desk software', href: 'https://www.linkedin.com/products/categories/help-desk-software' },
  { label: 'Social networking software', href: 'https://www.linkedin.com/products/categories/social-networking-software' },
  { label: 'Desktop publishing', href: 'https://www.linkedin.com/products/categories/desktop-publishing-software' },
];

const GAMES: SectionLink[] = [
  { label: 'Patches', href: 'https://www.linkedin.com/games/patches/' },
  { label: 'Zip', href: 'https://www.linkedin.com/games/zip/' },
  { label: 'Mini Sudoku', href: 'https://www.linkedin.com/games/mini-sudoku/' },
  { label: 'Queens', href: 'https://www.linkedin.com/games/queens/' },
  { label: 'Tango', href: 'https://www.linkedin.com/games/tango/' },
  { label: 'Pinpoint', href: 'https://www.linkedin.com/games/pinpoint/' },
  { label: 'Crossclimb', href: 'https://www.linkedin.com/games/crossclimb/' },
];

const SLIDES = [
  {
    title: 'slide1Title',
    text: 'slide1Text',
    image: '/photos/studio-portfolio.webp',
  },
  {
    title: 'slide2Title',
    text: 'slide2Text',
    image: '/photos/studio-letters.webp',
  },
  {
    title: 'slide3Title',
    text: 'slide3Text',
    image: '/photos/studio-explore.webp',
  },
];

const COURSES: SectionLink[] = [
  { label: 'Business Analysis and Strategy', href: 'https://www.linkedin.com/learning/topics/business-analysis-and-strategy' },
  { label: 'Business Software and Tools', href: 'https://www.linkedin.com/learning/topics/business-software-and-tools' },
  { label: 'Career Development', href: 'https://www.linkedin.com/learning/topics/career-development-5' },
  { label: 'Customer Service', href: 'https://www.linkedin.com/learning/topics/customer-service-3' },
  { label: 'Finance and Accounting', href: 'https://www.linkedin.com/learning/topics/finance-and-accounting' },
  { label: 'Human Resources', href: 'https://www.linkedin.com/learning/topics/human-resources-3' },
  { label: 'Leadership and Management', href: 'https://www.linkedin.com/learning/topics/leadership-and-management' },
  { label: 'Marketing', href: 'https://www.linkedin.com/learning/topics/marketing-2' },
  { label: 'Project Management', href: 'https://www.linkedin.com/learning/topics/project-management' },
  { label: 'Sales', href: 'https://www.linkedin.com/learning/topics/sales-3' },
  { label: 'Graphic Design', href: 'https://www.linkedin.com/learning/topics/graphic-design' },
  { label: 'User Experience', href: 'https://www.linkedin.com/learning/topics/user-experience' },
  { label: 'Artificial Intelligence (AI)', href: 'https://www.linkedin.com/learning/topics/artificial-intelligence' },
  { label: 'Cybersecurity', href: 'https://www.linkedin.com/learning/topics/security-3' },
  { label: 'Data Science', href: 'https://www.linkedin.com/learning/topics/data-science' },
  { label: 'Software Development', href: 'https://www.linkedin.com/learning/topics/software-development' },
  { label: 'Web Development', href: 'https://www.linkedin.com/learning/topics/web-development' },
];

const INTENTS: SectionLink[] = [
  { label: 'Find a colleague or classmate', href: 'https://www.linkedin.com/pub/dir/+/+' },
  { label: 'Find a job', href: 'https://www.linkedin.com/jobs/' },
  { label: 'Find a course', href: 'https://www.linkedin.com/learning/search' },
];

const DIRECTORY: { title: string; links: SectionLink[] }[] = [
  {
    title: 'General',
    links: [
      { label: 'Join now', href: '/register' },
      { label: 'Help Center', href: 'https://www.linkedin.com/help/linkedin?lang=ru' },
      { label: 'About', href: 'https://about.linkedin.com/' },
      { label: 'Press', href: 'https://press.linkedin.com/' },
      { label: 'Blog', href: 'https://blog.linkedin.com/' },
      { label: 'Careers', href: 'https://www.linkedin.com/company/linkedin/jobs' },
      { label: 'Developers', href: 'https://developer.linkedin.com/' },
    ],
  },
  {
    title: 'Explore LinkedIn',
    links: [
      { label: 'Learning', href: 'https://www.linkedin.com/learning/' },
      { label: 'Jobs', href: 'https://www.linkedin.com/jobs' },
      { label: 'Games', href: 'https://www.linkedin.com/games' },
      { label: 'Mobile apps', href: 'https://members.linkedin.com/apps' },
      { label: 'Services', href: 'https://www.linkedin.com/services' },
      { label: 'Products', href: 'https://www.linkedin.com/products' },
      { label: 'Top companies', href: 'https://www.linkedin.com/hubs/top-companies/' },
      { label: 'Top startups', href: 'https://www.linkedin.com/hubs/top-startups/' },
      { label: 'Top colleges', href: 'https://www.linkedin.com/hubs/top-colleges/' },
    ],
  },
  {
    title: 'For business',
    links: [
      { label: 'Hiring', href: 'https://business.linkedin.com/talent-solutions' },
      { label: 'Marketing', href: 'https://business.linkedin.com/marketing-solutions' },
      { label: 'Sales', href: 'https://business.linkedin.com/sales-solutions' },
      { label: 'Learning', href: 'https://learning.linkedin.com/' },
    ],
  },
  {
    title: 'Directories',
    links: [
      { label: 'Members', href: 'https://www.linkedin.com/directory/people' },
      { label: 'Jobs', href: 'https://www.linkedin.com/directory/jobs' },
      { label: 'Companies', href: 'https://www.linkedin.com/directory/companies' },
      { label: 'Featured', href: 'https://www.linkedin.com/directory/featured' },
      { label: 'Learning', href: 'https://www.linkedin.com/directory/learning' },
      { label: 'Posts', href: 'https://www.linkedin.com/directory/posts' },
      { label: 'Articles', href: 'https://www.linkedin.com/directory/articles' },
      { label: 'Schools', href: 'https://www.linkedin.com/directory/schools' },
      { label: 'News', href: 'https://www.linkedin.com/directory/news' },
      { label: 'Newsletters', href: 'https://www.linkedin.com/directory/newsletters' },
      { label: 'Services', href: 'https://www.linkedin.com/directory/services' },
      { label: 'Products', href: 'https://www.linkedin.com/directory/products' },
      { label: 'People search', href: 'https://www.linkedin.com/directory/people-search' },
    ],
  },
];

const LEGAL: SectionLink[] = [
  { label: 'About', href: 'https://about.linkedin.com' },
  { label: 'Accessibility', href: 'https://www.linkedin.com/accessibility' },
  { label: 'User Agreement', href: 'https://www.linkedin.com/legal/user-agreement' },
  { label: 'Privacy Policy', href: 'https://www.linkedin.com/legal/privacy-policy' },
  { label: 'Cookie Policy', href: 'https://www.linkedin.com/legal/cookie-policy' },
  { label: 'Copyright Policy', href: 'https://www.linkedin.com/legal/copyright-policy' },
  { label: 'Brand Policy', href: 'https://brand.linkedin.com/policies' },
  { label: 'Guest controls', href: 'https://www.linkedin.com/psettings/guest-controls' },
  { label: 'Community guidelines', href: 'https://www.linkedin.com/legal/professional-community-policies' },
];

interface PasswordMotion {
  success: boolean;
  count: number;
}

function drawPassword(canvas: HTMLCanvasElement, motion: PasswordMotion) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bounds = canvas.getBoundingClientRect();
  const input = canvas.parentElement?.querySelector('input');
  const panel = canvas.closest('[data-slot="card"]');
  if (!input || !panel) return;
  const field = input.getBoundingClientRect();
  const card = panel.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(bounds.width * ratio);
  canvas.height = Math.round(bounds.height * ratio);
  ctx.scale(ratio, ratio);
  ctx.lineCap = 'round';
  const centerX = bounds.width / 2;
  const floor = field.bottom - bounds.top - 2;
  const center = card.top - bounds.top + card.height / 2 - 28;
  const width = field.width - 22;
  const count = Math.min(motion.count, Math.floor((width - 76) / 9));
  const start = performance.now();
  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const ease = (value: number) => (1 - Math.cos(Math.PI * clamp(value))) / 2;
  let frame = 0;

  const draw = (now: number) => {
    const elapsed = (now - start) / 1000;
    ctx.clearRect(0, 0, bounds.width, bounds.height);
    const gather = ease(elapsed / 0.4);
    const wrap = motion.success ? ease((elapsed - 0.21) / 0.44) : 0;
    const flight = Math.max(0, elapsed - 0.4);
    const sag = motion.success ? 0 : 38 * gather - 64 * ease(flight / 0.14) + 26 * ease((flight - 0.14) / 0.18);

    // Хат нуқтаҳоро мепаронад ё ба ҳалқа табдил меёбад.
    const point = (position: number) => ({
      x: centerX + position * width / 2 * (1 - wrap) + 51 * Math.sin(position * Math.PI) * wrap,
      y: (floor + sag * (1 - position * position)) * (1 - wrap) + (center + 51 * Math.cos(position * Math.PI)) * wrap,
    });
    ctx.globalAlpha = motion.success ? 1 : 1 - ease((elapsed - 0.74) / 0.2);
    ctx.strokeStyle = motion.success ? '#079669' : '#e34152';
    ctx.lineWidth = 2.5 + wrap * 2;
    ctx.beginPath();
    for (let step = -60; step <= 60; step++) {
      const edge = point(step / 60);
      ctx.lineTo(edge.x, edge.y);
    }
    ctx.stroke();
    if (sag > 0) {
      ctx.fillStyle = '#f7faff';
      ctx.fill();
    }

    const rise = Math.min(360, card.height * 0.64);
    for (let index = 0; index < count; index++) {
      const spread = count === 1 ? 0 : 2 * index / (count - 1) - 1;
      const from = -width / 2 + 35 + index * 9;
      const x = from * (1 - gather) + spread * Math.min(64, count * 4) * gather;
      const dot = point(2 * x / width);
      let y = dot.y - 7 - 15 * (1 - gather);
      let dotX = dot.x;
      if (motion.success) {
        const ring = point(spread * 0.96);
        dotX += (ring.x - dotX) * wrap;
        y += (ring.y - y) * wrap;
        ctx.globalAlpha = 1 - ease((elapsed - 0.55) / 0.18);
      } else if (flight > 0) {
        dotX += spread * width * 0.65 * flight;
        y = floor + 31 + rise * (4 * flight * flight - 4 * flight * (1 - 0.17 * spread ** 2));
        ctx.globalAlpha = 1 - ease((flight - 1) / 0.22);
      }
      ctx.fillStyle = motion.success ? '#079669' : '#084d91';
      ctx.beginPath();
      ctx.arc(dotX, y, 3.6 + Math.min(flight * 4, 2), 0, 2 * Math.PI);
      ctx.fill();
    }
    if (elapsed < (motion.success ? 0.8 : 1.64)) frame = requestAnimationFrame(draw);
  };

  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}

interface GuestSectionsProps {
  mode: 'login' | 'register';
  action: (data: AuthInput) => Promise<string | undefined>;
}

export default function GuestSections({ mode, action }: GuestSectionsProps) {
  const t = useTranslations('Auth');
  const linkText = useTranslations('Links');
  const errors = useTranslations('Errors');
  const registering = mode === 'register';
  const { user } = useAuth();
  const router = useRouter();
  const [jobsOpen, setJobsOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const { register, handleSubmit, setFocus, formState } = useForm<AuthInput>();
  const saving = formState.isSubmitting;
  const [length, setLength] = useState(0);
  const [motion, setMotion] = useState<PasswordMotion | null>(null);
  const success = motion?.success === true;
  const rejected = motion?.success === false;
  const serverEmailError = error !== '' && (error === errors('Email is already registered') || error === errors('Invalid email address'));
  const emailError = serverEmailError ? error : formState.errors.email?.message;
  const passwordError = error && !serverEmailError ? error : formState.errors.password?.message;
  const faded = success ? 'pointer-events-none opacity-0' : 'opacity-100';
  const title = registering ? t('createAccount') : t('signInTitle');
  const done = registering ? t('accountCreated') : t('signedIn');
  let buttonText = registering ? t('createAccount') : t('signIn');
  if (saving) buttonText = registering ? t('creating') : t('signingIn');
  if (success) buttonText = done;

  let hint = '';
  if (registering || (length > 0 && length < 6)) hint = t('hintLength');
  if (registering && length >= 6) hint = t('hintValid');

  // Баъди вуруд аввал аниматсияро тамом мекунем.
  useEffect(() => {
    if (!user || saving) return;
    if (!success || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      router.replace('/feed');
      return;
    }
    const timer = window.setTimeout(() => router.replace('/feed'), 1250);
    return () => window.clearTimeout(timer);
  }, [user, saving, success, router]);

  function rejectPassword(message: string) {
    setError(message);
    setMotion({ success: false, count: length });
    setVisible(false);
    setFocus('password');
  }

  async function onSubmit(data: AuthInput) {
    if (success) return;

    setError('');
    setMotion(null);
    setVisible(false);
    try {
      const message = await action(data);
      if (message === errors('Wrong email or password')) {
        rejectPassword(message);
        return;
      }
      if (message) {
        setError(message);
        return;
      }
      setMotion({ success: true, count: data.password.length });
    } catch {
      setError(t('noConnection'));
    }
  }

  const authForm = (
    <section className="mx-auto grid w-full max-w-[1128px] items-center gap-6 px-4 py-8 sm:py-12 md:min-h-[calc(100svh-74px)] md:grid-cols-[minmax(348px,412px)_1fr] lg:gap-12">
      <Card className="relative mx-auto w-full max-w-[432px] gap-0 overflow-visible rounded-lg border border-gray-300 p-4 ring-0 sm:p-6 lg:p-8">
        <div className={`mb-6 transition-opacity motion-reduce:transition-none ${faded}`}>
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-black/90 lg:text-[32px]">
            {title}
          </h1>
          <p className="mt-2 text-base text-black/60">{registering ? t('joinText') : t('welcome')}</p>
        </div>
        <form
          method="post"
          noValidate
          onSubmit={handleSubmit(onSubmit, (fields) => {
            // Аниматсияи рад танҳо вақте, ки хато фақат дар парол аст
            if (fields.password?.type === 'minLength' && !fields.email && !fields.firstName && !fields.lastName) rejectPassword(t('short'));
          })}
          aria-busy={saving}
          inert={success}
          onInput={() => {
            setError('');
            setMotion(null);
          }}
          className="flex flex-col gap-4 [&_input]:h-12 [&_input]:border-gray-400! [&_input]:bg-white [&_input]:text-base! [&_input]:focus-visible:border-[#0a66c2]! [&_input]:focus-visible:ring-blue-100"
        >
          <div className={`grid gap-4 transition-opacity motion-reduce:transition-none ${faded}`}>
            {registering && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <Label htmlFor="firstName">{t('firstName')}</Label>
                    <Input id="firstName" autoComplete="given-name" className="px-3.5!" readOnly={saving} aria-invalid={formState.errors.firstName !== undefined} {...register('firstName', { required: errors('First name is required'), minLength: { value: 2, message: errors('First name must be at least 2 characters') }, maxLength: { value: 50, message: errors('First name must be at most 50 characters') } })} />
                    {formState.errors.firstName && <p role="alert" className="text-sm leading-5 text-red-600">{formState.errors.firstName.message}</p>}
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <Label htmlFor="lastName">{t('lastName')}</Label>
                    <Input id="lastName" autoComplete="family-name" className="px-3.5!" readOnly={saving} aria-invalid={formState.errors.lastName !== undefined} {...register('lastName', { required: errors('Last name is required'), minLength: { value: 2, message: errors('Last name must be at least 2 characters') }, maxLength: { value: 50, message: errors('Last name must be at most 50 characters') } })} />
                    {formState.errors.lastName && <p role="alert" className="text-sm leading-5 text-red-600">{formState.errors.lastName.message}</p>}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="headline">{t('headline')} <span className="font-normal text-slate-500">{t('optional')}</span></Label>
                  <Input id="headline" autoComplete="organization-title" placeholder={t('headlineExample')} maxLength={100} className="px-3.5!" readOnly={saving} {...register('headline')} />
                </div>
              </>
            )}
            <div className="flex flex-col gap-1">
              <Label htmlFor="email">{t('email')}</Label>
              <div className="relative">
                <Mail aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-slate-500" />
                <Input type="email" id="email" autoComplete={registering ? 'email' : 'username'} placeholder="name@example.com" aria-invalid={emailError !== undefined} aria-describedby="email-note" className="pl-11! pr-3.5! aria-invalid:border-red-400! aria-invalid:ring-red-100!" readOnly={saving} {...register('email', { required: errors('Email is required'), pattern: { value: /^\S+@\S+\.\S+$/, message: errors('Invalid email address') } })} />
              </div>
              <p id="email-note" role="status" className="text-sm leading-5 text-red-600 empty:hidden">{emailError}</p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="password" className={`transition-opacity motion-reduce:transition-none ${faded}`}>{t('password')}</Label>
            <div className="relative">
              <div className={`relative transition-opacity motion-reduce:transition-none ${faded}`}>
                <LockKeyhole aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-slate-500" />
                <Input
                  id="password"
                  type={visible ? 'text' : 'password'}
                  autoComplete={registering ? 'new-password' : 'current-password'}
                  readOnly={saving}
                  aria-describedby="password-note"
                  aria-invalid={rejected}
                  className={`px-11! aria-invalid:border-red-400! aria-invalid:ring-red-100! ${visible ? '' : 'tracking-[3px]'}`}
                  {...register('password', {
                    required: errors('Password is required'),
                    minLength: { value: 6, message: t('short') },
                    onChange: (event) => setLength(event.target.value.length),
                  })}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label={visible ? t('hidePassword') : t('showPassword')}
                  aria-pressed={visible}
                  onClick={() => {
                    setMotion(null);
                    setVisible(!visible);
                  }}
                  className="absolute top-1 right-1 size-10 rounded-full text-black/60 hover:bg-blue-100 hover:text-[#0a66c2] [&_svg]:size-[19px]"
                >
                  {visible ? <EyeOff /> : <Eye />}
                </Button>
                {length > 0 && !rejected && (
                  <span aria-hidden className={`pointer-events-none absolute inset-x-2 h-3 border-b-[3px] transition-all duration-300 motion-reduce:transition-none ${length < 6 ? '-bottom-1 rounded-b-[50%_9px] border-red-400' : 'bottom-0 rounded-b-[50%_2px] border-emerald-500'}`} />
                )}
              </div>
              {motion && (
                <canvas
                  ref={(canvas) => {
                    if (canvas) return drawPassword(canvas, motion);
                  }}
                  aria-hidden
                  className="pointer-events-none absolute -top-[420px] -left-1/2 z-20 h-[900px] w-[200%] motion-reduce:hidden"
                />
              )}
            </div>
            <div id="password-note" role="status" className={`min-h-5 text-sm leading-5 ${faded}`}>
              {passwordError && (
                <p className={`text-sm text-red-600 ${rejected ? 'motion-safe:animate-[enter_150ms_ease-out_700ms_both] [--tw-enter-opacity:0]' : ''}`}>
                  {passwordError}
                </p>
              )}
              {!passwordError && <p className={length >= 6 ? 'text-emerald-700' : 'text-slate-600'}>{hint}</p>}
            </div>
          </div>
          <Button
            type="submit"
            disabled={saving || success}
            className="group h-12 w-full gap-2 rounded-full bg-[#0a66c2] px-4 text-base! font-semibold! text-white! hover:bg-[#004182] disabled:opacity-100 motion-reduce:transition-none"
          >
            {buttonText}
            {!saving && !success && <ArrowRight className="transition-transform motion-safe:group-hover:translate-x-1" />}
          </Button>
        </form>
        <p className={`mt-5 text-center text-sm text-slate-600 transition-opacity motion-reduce:transition-none ${faded}`}>
          {registering ? t('haveAccount') : t('newHere')}{' '}
          <Link href={registering ? '/login' : '/register'} className="font-semibold text-[#0a66c2]! hover:underline" tabIndex={success ? -1 : 0}>
            {registering ? t('signIn') : t('joinNow')}
          </Link>
        </p>
        {success && (
          <div role="status" className="pointer-events-none absolute top-1/2 left-1/2 grid size-[106px] -translate-x-1/2 -translate-y-[81px] place-items-center rounded-full text-emerald-600 motion-reduce:border-4">
            <Check strokeWidth={3} className="size-14 motion-safe:animate-[enter_300ms_ease-out_600ms_both] [--tw-enter-opacity:0] [--tw-enter-scale:0.5]" />
            <span className="sr-only">{done}</span>
          </div>
        )}
      </Card>
      <img src="/photos/studio-workspace.webp" alt="" width={1240} height={1020} className="mx-auto h-auto w-full max-w-[432px] rounded-lg object-cover md:max-w-none" />
    </section>
  );

  if (registering) return authForm;

  return (
    <>
      {authForm}
      <p className="mx-auto max-w-2xl px-5 py-6 text-center text-xs leading-relaxed text-slate-600">
        {t('agree')}{' '}
        <a href="https://www.linkedin.com/legal/user-agreement" className="font-semibold text-[#0a66c2]! hover:underline">
          {linkText('User Agreement')}
        </a>,{' '}
        <a href="https://www.linkedin.com/legal/privacy-policy" className="font-semibold text-[#0a66c2]! hover:underline">
          {linkText('Privacy Policy')}
        </a> {t('and')}{' '}
        <a href="https://www.linkedin.com/legal/cookie-policy" className="font-semibold text-[#0a66c2]! hover:underline">
          {linkText('Cookie Policy')}
        </a>.
      </p>
      <section className="bg-slate-50">
        <PillSection
          title={t('topicsTitle')}
          text={t('topicsText')}
          links={TOPICS}
          allHref="https://www.linkedin.com/top-content/"
        />
      </section>

      <section>
        <PillSection
          title={t('jobsTitle')}
          links={jobsOpen ? JOBS : JOBS.slice(0, 10)}
          onMore={jobsOpen ? undefined : () => setJobsOpen(true)}
        />
      </section>

      <section className="bg-blue-50 px-4 py-8 text-center">
        <h2 className="mb-4 text-xl font-semibold text-black/90">
          {t('hireTitle')}
        </h2>
        <Button
          asChild
          variant="outline"
          className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
        >
          <a href="https://www.linkedin.com/talent/post-a-job">{t('postJob')}</a>
        </Button>
      </section>

      <section>
        <PillSection
          title={t('productsTitle')}
          text={t('productsText')}
          links={PRODUCTS}
          allHref="https://www.linkedin.com/products/home"
        />
      </section>

      <section>
        <PillSection
          title={t('gamesTitle')}
          text={t('gamesText')}
          links={GAMES}
        />
      </section>

      <section className="bg-slate-50 py-10">
        <div className="mx-auto max-w-[1128px] relative grid items-center gap-6 px-12 sm:px-16 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-xl font-semibold text-black/90">{t(SLIDES[slide].title)}</h2>
            <p className="mt-3 text-base leading-6 text-black/60">{t(SLIDES[slide].text)}</p>
          </div>
          <img src={SLIDES[slide].image} alt="" width={460} height={316} loading="lazy" className="mx-auto h-auto w-full max-w-[300px]" />
          {slide > 0 && (
            <Button
              type="button"
              aria-label={t('previous')}
              variant="ghost"
              size="icon-lg"
              className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full text-black/60"
              onClick={() => setSlide(slide - 1)}
            >
              <ChevronLeft className="size-[20px]" />
            </Button>
          )}
          {slide < SLIDES.length - 1 && (
            <Button
              type="button"
              aria-label={t('next')}
              variant="ghost"
              size="icon-lg"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full text-black/60"
              onClick={() => setSlide(slide + 1)}
            >
              <ChevronRight className="size-[20px]" />
            </Button>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1128px] grid gap-8 px-4 py-10 md:grid-cols-2 md:gap-12">
        <div>
          <img src="/photos/studio-letters.webp" alt="" className="h-28 w-auto" loading="lazy" />
          <h2 className="my-4 text-xl font-semibold text-black/90">
            {t('reconnect')}
          </h2>
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
          >
            <a href="https://www.linkedin.com/pub/dir/+/+">{t('findPeople')}</a>
          </Button>
        </div>
        <div>
          <img src="/photos/studio-explore.webp" alt="" className="h-28 w-auto" loading="lazy" />
          <h2 className="my-4 text-xl font-semibold text-black/90">
            {t('learn')}
          </h2>
          <details className="relative max-w-[360px]">
            <summary className="flex h-10 cursor-pointer list-none items-center justify-between rounded-full border border-gray-300 px-4 text-sm font-semibold text-black/90">
              {t('chooseTopic')}
              <ChevronDown className="size-[24px]" />
            </summary>
            <ul className="absolute inset-x-0 top-full z-[5] max-h-[300px] overflow-y-auto rounded-lg border border-black/10 bg-white py-2 shadow-lg">
              {COURSES.map((el) => (
                <li key={el.label}>
                  <a href={el.href} className="block px-4 py-2 text-base hover:bg-gray-100">
                    {linkText(el.label)}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-[1128px] items-center gap-6 px-4 py-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold text-black/90">
              {t('whyTitle')}
            </h2>
            <p className="mt-2 text-sm text-black/60">
              {t('whyText')}
            </p>
            <ul className="mt-5 flex max-w-[360px] flex-col gap-2">
              {INTENTS.map((el) => (
                <li key={el.label}>
                  <Button asChild variant="outline" className="w-full justify-between h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50">
                    <a href={el.href}>
                      {linkText(el.label)}
                      <ChevronRight className="size-4" />
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          <img src="/photos/coworking.webp" alt="" loading="lazy" className="mx-auto w-full rounded-lg" />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1128px] px-4 pt-10 text-center">
          <h2 className="text-xl font-semibold text-black/90">
            {t('joinTitle')}
          </h2>
          <Button
            asChild
            className="mt-4 h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
          >
            <Link href="/register">{t('getStarted')}</Link>
          </Button>
        </div>
        <img src="/photos/studio-valley.webp" alt="" loading="lazy" className="mt-8 h-40 w-full object-cover lg:h-64" />
      </section>

      <footer>
        <div className="bg-slate-50">
          <div className="mx-auto max-w-[1128px] px-4 grid grid-cols-2 gap-6 py-6 lg:grid-cols-5">
            <img src="/linkedin-logo.svg" alt="LinkedIn" className="col-span-2 w-[84px] lg:col-span-1" />
            {DIRECTORY.map((el) => (
              <div key={el.title}>
                <h3 className="mb-3 text-base leading-tight font-semibold text-black/90">{linkText(el.title)}</h3>
                <ul className="flex flex-col gap-[6px]">
                  {el.links.map((el) => (
                    <li key={el.label} className="leading-none">
                      <a href={el.href} className="text-sm leading-5 text-black/60! hover:text-[#0a66c2]! hover:underline">
                        {linkText(el.label)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <ul className="mx-auto max-w-[1128px] px-4 flex flex-wrap items-center gap-x-4 gap-y-3 py-5 text-xs text-[#666666]">
          <li className="flex items-center gap-2">
            <img src="/linkedin-logo.svg" alt="LinkedIn" className="w-[56px] brightness-[0]" />© 2026
          </li>
          {LEGAL.map((el) => (
            <li key={el.label}>
              <a href={el.href} className="font-semibold hover:text-[#0a66c2]! hover:underline">
                {linkText(el.label)}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
