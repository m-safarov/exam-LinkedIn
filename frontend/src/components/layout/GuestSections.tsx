// OWNER: SHARED — Қисмҳои поёни саҳифаи меҳмон (/login) ва footer.
'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import PillSection, { type SectionLink } from '@/components/layout/PillSection';
import { Button } from '@/components/ui/button';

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
    title: 'Let recruiters know you’re looking for work',
    text: 'Choose whether to share your availability with recruiters or with everyone in your network.',
    image: '/photos/studio-portfolio.webp',
  },
  {
    title: 'Start a conversation with a colleague',
    text: 'A short message can help you catch up with people you worked with and hear about new opportunities.',
    image: '/photos/studio-letters.webp',
  },
  {
    title: 'Follow news in your field',
    text: 'Read the latest posts and newsletters from people in your industry.',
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
  action: (data: FormData) => Promise<string | undefined>;
}

export default function GuestSections({ mode, action }: GuestSectionsProps) {
  const registering = mode === 'register';
  const { user } = useAuth();
  const router = useRouter();
  const [jobsOpen, setJobsOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [length, setLength] = useState(0);
  const [motion, setMotion] = useState<PasswordMotion | null>(null);
  const success = motion?.success === true;
  const rejected = motion?.success === false;
  const faded = success ? 'pointer-events-none opacity-0' : 'opacity-100';
  const title = registering ? 'Create account' : 'Sign in to LinkedIn';
  const done = registering ? 'Account created' : 'Signed in';
  let buttonText = registering ? 'Create account' : 'Sign in';
  if (saving) buttonText = registering ? 'Creating account…' : 'Signing in…';
  if (success) buttonText = done;

  let hint = '';
  if (registering || (length > 0 && length < 6)) hint = 'At least 6 characters';
  if (registering && length >= 6) hint = 'Password length is valid';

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

  function rejectPassword(input: HTMLInputElement, message: string) {
    setError(message);
    setMotion({ success: false, count: input.value.length });
    setVisible(false);
    input.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || success) return;
    const input = event.currentTarget.querySelector('input[name="password"]');
    if (!(input instanceof HTMLInputElement)) return;
    const count = input.value.length;
    if (count < 6) {
      rejectPassword(input, 'Enter at least 6 characters.');
      return;
    }

    setError('');
    setMotion(null);
    setVisible(false);
    setSaving(true);
    try {
      const message = await action(new FormData(event.currentTarget));
      if (message === 'Wrong email or password') {
        rejectPassword(input, message);
        return;
      }
      if (message) {
        setError(message);
        return;
      }
      setMotion({ success: true, count });
    } catch {
      setError('Could not connect. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  const authForm = (
    <section className="mx-auto grid w-full max-w-[1128px] items-center gap-6 px-4 py-8 sm:py-12 md:min-h-[calc(100svh-74px)] md:grid-cols-[minmax(348px,412px)_1fr] lg:gap-12">
      <Card className="relative mx-auto w-full max-w-[432px] gap-0 overflow-visible rounded-lg border border-gray-300 p-4 ring-0 sm:p-6 lg:p-8">
        <div className={`mb-6 transition-opacity motion-reduce:transition-none ${faded}`}>
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight text-black/90 lg:text-[32px]">
            {title}
          </h1>
          <p className="mt-2 text-base text-black/60">{registering ? 'Join the community' : 'Welcome back!'}</p>
        </div>
        <form
          method="post"
          onSubmit={handleSubmit}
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
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" name="firstName" autoComplete="given-name" required minLength={2} maxLength={50} className="px-3.5!" readOnly={saving} />
                  </div>
                  <div className="flex min-w-0 flex-col gap-1">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" name="lastName" autoComplete="family-name" required minLength={2} maxLength={50} className="px-3.5!" readOnly={saving} />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <Label htmlFor="headline">Headline <span className="font-normal text-slate-500">(optional)</span></Label>
                  <Input id="headline" name="headline" autoComplete="organization-title" placeholder="e.g. Frontend Developer" maxLength={100} className="px-3.5!" readOnly={saving} />
                </div>
              </>
            )}
            <div className="flex flex-col gap-1">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-slate-500" />
                <Input type="email" id="email" name="email" autoComplete={registering ? 'email' : 'username'} placeholder="name@example.com" required className="pl-11! pr-3.5!" readOnly={saving} />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="password" className={`transition-opacity motion-reduce:transition-none ${faded}`}>Password</Label>
            <div className="relative">
              <div className={`relative transition-opacity motion-reduce:transition-none ${faded}`}>
                <LockKeyhole aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-slate-500" />
                <Input
                  id="password"
                  name="password"
                  type={visible ? 'text' : 'password'}
                  autoComplete={registering ? 'new-password' : 'current-password'}
                  required
                  minLength={6}
                  readOnly={saving}
                  aria-describedby="password-note"
                  aria-invalid={rejected}
                  className={`px-11! aria-invalid:border-red-400! aria-invalid:ring-red-100! ${visible ? '' : 'tracking-[3px]'}`}
                  onInput={(event) => {
                    setLength(event.currentTarget.value.length);
                  }}
                  onInvalid={(event) => {
                    if (event.currentTarget.validity.tooShort && event.currentTarget.form?.querySelector(':invalid') === event.currentTarget) {
                      event.preventDefault();
                      rejectPassword(event.currentTarget, 'Enter at least 6 characters.');
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-lg"
                  aria-label={visible ? 'Hide password' : 'Show password'}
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
              {error && (
                <p className={`text-sm text-red-600 ${rejected ? 'motion-safe:animate-[enter_150ms_ease-out_700ms_both] [--tw-enter-opacity:0]' : ''}`}>
                  {error}
                </p>
              )}
              {!error && <p className={length >= 6 ? 'text-emerald-700' : 'text-slate-600'}>{hint}</p>}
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
          {registering ? 'Already have an account?' : 'New to LinkedIn?'}{' '}
          <Link href={registering ? '/login' : '/register'} className="font-semibold text-[#0a66c2]! hover:underline" tabIndex={success ? -1 : 0}>
            {registering ? 'Sign in' : 'Join now'}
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
        By signing in, you agree to the LinkedIn{' '}
        <a href="https://www.linkedin.com/legal/user-agreement" className="font-semibold text-[#0a66c2]! hover:underline">
          User Agreement
        </a>,{' '}
        <a href="https://www.linkedin.com/legal/privacy-policy" className="font-semibold text-[#0a66c2]! hover:underline">
          Privacy Policy
        </a> and{' '}
        <a href="https://www.linkedin.com/legal/cookie-policy" className="font-semibold text-[#0a66c2]! hover:underline">
          Cookie Policy
        </a>.
      </p>
      <section className="bg-slate-50">
        <PillSection
          title="Explore topics on LinkedIn"
          text="Read posts from people who work in your field."
          links={TOPICS}
          allHref="https://www.linkedin.com/top-content/"
        />
      </section>

      <section>
        <PillSection
          title="Find a job or internship"
          links={jobsOpen ? JOBS : JOBS.slice(0, 10)}
          onMore={jobsOpen ? undefined : () => setJobsOpen(true)}
        />
      </section>

      <section className="bg-blue-50 px-4 py-8 text-center">
        <h2 className="mb-4 text-xl font-semibold text-black/90">
          Looking for your next hire?
        </h2>
        <Button
          asChild
          variant="outline"
          className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
        >
          <a href="https://www.linkedin.com/talent/post-a-job">Post a job</a>
        </Button>
      </section>

      <section>
        <PillSection
          title="Compare tools for work"
          text="Find software recommended by people who use it."
          links={PRODUCTS}
          allHref="https://www.linkedin.com/products/home"
        />
      </section>

      <section>
        <PillSection
          title="Play a daily game"
          text="Take a break and compare scores with your connections."
          links={GAMES}
        />
      </section>

      <section className="bg-slate-50 py-10">
        <div className="mx-auto max-w-[1128px] relative grid items-center gap-6 px-12 sm:px-16 md:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-xl font-semibold text-black/90">{SLIDES[slide].title}</h2>
            <p className="mt-3 text-base leading-6 text-black/60">{SLIDES[slide].text}</p>
          </div>
          <img src={SLIDES[slide].image} alt="" width={460} height={316} loading="lazy" className="mx-auto h-auto w-full max-w-[300px]" />
          {slide > 0 && (
            <Button
              type="button"
              aria-label="Previous"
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
              aria-label="Next"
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
            Reconnect with people you know
          </h2>
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
          >
            <a href="https://www.linkedin.com/pub/dir/+/+">Find people</a>
          </Button>
        </div>
        <div>
          <img src="/photos/studio-explore.webp" alt="" className="h-28 w-auto" loading="lazy" />
          <h2 className="my-4 text-xl font-semibold text-black/90">
            Learn a new skill
          </h2>
          <details className="relative max-w-[360px]">
            <summary className="flex h-10 cursor-pointer list-none items-center justify-between rounded-full border border-gray-300 px-4 text-sm font-semibold text-black/90">
              Choose a topic
              <ChevronDown className="size-[24px]" />
            </summary>
            <ul className="absolute inset-x-0 top-full z-[5] max-h-[300px] overflow-y-auto rounded-lg border border-black/10 bg-white py-2 shadow-lg">
              {COURSES.map((el) => (
                <li key={el.label}>
                  <a href={el.href} className="block px-4 py-2 text-base hover:bg-gray-100">
                    {el.label}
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
              What brings you to LinkedIn?
            </h2>
            <p className="mt-2 text-sm text-black/60">
              Find people, opportunities and courses in your field.
            </p>
            <ul className="mt-5 flex max-w-[360px] flex-col gap-2">
              {INTENTS.map((el) => (
                <li key={el.label}>
                  <Button asChild variant="outline" className="w-full justify-between h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50">
                    <a href={el.href}>
                      {el.label}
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
            Join your colleagues and classmates on LinkedIn
          </h2>
          <Button
            asChild
            className="mt-4 h-10 rounded-full bg-[#0a66c2] px-4 font-semibold! text-white! hover:bg-[#004182]"
          >
            <Link href="/register">Get started</Link>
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
                <h3 className="mb-3 text-base leading-tight font-semibold text-black/90">{el.title}</h3>
                <ul className="flex flex-col gap-[6px]">
                  {el.links.map((el) => (
                    <li key={el.label} className="leading-none">
                      <a href={el.href} className="text-sm leading-5 text-black/60! hover:text-[#0a66c2]! hover:underline">
                        {el.label}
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
                {el.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
