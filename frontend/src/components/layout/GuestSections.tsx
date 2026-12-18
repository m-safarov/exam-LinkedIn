// OWNER: SHARED — Қисмҳои поёни саҳифаи меҳмон (/login) ва footer.
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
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
  'Инженерное дело',
  'Развитие бизнеса',
  'Финансы',
  'Помощник по административной работе',
  'Сотрудник розничной торговли',
  'Служба поддержки',
  'Операционная деятельность',
  'Информационные технологии',
  'Маркетинг',
  'Кадровое сопровождение',
  'Услуги в области здравоохранения',
  'Продажи',
  'Управление проектами и программами',
  'Бухгалтерский учет',
  'Искусство и дизайн',
  'Общественные и социальные услуги',
  'Консультирование',
  'Образование',
  'Предпринимательство',
  'Юриспруденция',
  'СМИ и информационное взаимодействие',
  'Военная и гражданская оборона',
  'Управление продуктами',
  'Закупки и снабжение',
  'Обеспечение качества',
  'Недвижимость',
  'Научно-исследовательская деятельность',
  'Поддержка',
  'Административная деятельность',
].map((label) => ({ label, href: `https://www.linkedin.com/jobs/search?keywords=${encodeURIComponent(label)}` }));

const PRODUCTS: SectionLink[] = [
  { label: 'Платформы электронной коммерции', href: 'https://www.linkedin.com/products/categories/e-commerce-platforms' },
  { label: 'Программное обеспечение для CRM-систем', href: 'https://www.linkedin.com/products/categories/customer-relationship-management-software' },
  { label: 'Системы управления персоналом', href: 'https://www.linkedin.com/products/categories/human-resources-management-systems' },
  { label: 'Программное обеспечение для рекрутинга', href: 'https://www.linkedin.com/products/categories/recruiting-software' },
  { label: 'Программное обеспечение для сбора аналитики по продажам', href: 'https://www.linkedin.com/products/categories/sales-intelligence-software' },
  { label: 'Программное обеспечение для управления проектами', href: 'https://www.linkedin.com/products/categories/project-management-software' },
  { label: 'Программное обеспечение для службы поддержки', href: 'https://www.linkedin.com/products/categories/help-desk-software' },
  { label: 'Программное обеспечение для социальных сетей', href: 'https://www.linkedin.com/products/categories/social-networking-software' },
  { label: 'Программное обеспечение для настольных издательских систем', href: 'https://www.linkedin.com/products/categories/desktop-publishing-software' },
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
    title: 'Сообщите, что вы в поиске работы',
    text: 'С помощью функции «В поиске работы» вы можете дать знать рекрутерам в частном порядке или поделиться с сообществом LinkedIn, что вы открыты новым карьерным возможностям.',
    image: '/guest-open-to-work.svg',
  },
  {
    title: 'Сегодняшние обсуждения могут завтра обернуться новой карьерной возможностью',
    text: 'Отправка сообщений людям, которых вы знаете, – прекрасный способ укрепить взаимоотношения, когда вы делаете следующий шаг в своей карьере.',
    image: '/guest-conversation.svg',
  },
  {
    title: 'Оставайтесь в курсе отраслевых новостей',
    text: 'Видео в прямом эфире, истории, рассылки и многое другое – в LinkedIn много способов следить за последними обсуждениями в вашей отрасли.',
    image: '/guest-news.svg',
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
  { label: 'Найдите сотрудника или однокурсника', href: 'https://www.linkedin.com/pub/dir/+/+' },
  { label: 'Найдите новую работу', href: 'https://www.linkedin.com/jobs/' },
  { label: 'Найдите курс или тренинг', href: 'https://www.linkedin.com/learning/search' },
];

const DIRECTORY: { title: string; links: SectionLink[] }[] = [
  {
    title: 'Общая информация',
    links: [
      { label: 'Зарегистрироваться', href: '/register' },
      { label: 'Справка', href: 'https://www.linkedin.com/help/linkedin?lang=ru' },
      { label: 'Общие сведения', href: 'https://about.linkedin.com/' },
      { label: 'Пресса', href: 'https://press.linkedin.com/' },
      { label: 'Блог', href: 'https://blog.linkedin.com/' },
      { label: 'Карьера', href: 'https://www.linkedin.com/company/linkedin/jobs' },
      { label: 'Разработчикам', href: 'https://developer.linkedin.com/' },
    ],
  },
  {
    title: 'Просмотр информации в LinkedIn',
    links: [
      { label: 'Обучение', href: 'https://www.linkedin.com/learning/' },
      { label: 'Вакансии', href: 'https://www.linkedin.com/jobs' },
      { label: 'Игры', href: 'https://www.linkedin.com/games' },
      { label: 'Мобильные приложения', href: 'https://members.linkedin.com/apps' },
      { label: 'Услуги', href: 'https://www.linkedin.com/services' },
      { label: 'Продукты', href: 'https://www.linkedin.com/products' },
      { label: 'Топ-компании', href: 'https://www.linkedin.com/hubs/top-companies/' },
      { label: 'Топ-стартапы', href: 'https://www.linkedin.com/hubs/top-startups/' },
      { label: 'Топ-колледжи', href: 'https://www.linkedin.com/hubs/top-colleges/' },
    ],
  },
  {
    title: 'Решения для бизнеса',
    links: [
      { label: 'Решения для найма', href: 'https://business.linkedin.com/talent-solutions' },
      { label: 'Маркетинг', href: 'https://business.linkedin.com/marketing-solutions' },
      { label: 'Продажи', href: 'https://business.linkedin.com/sales-solutions' },
      { label: 'Обучение', href: 'https://learning.linkedin.com/' },
    ],
  },
  {
    title: 'Каталоги',
    links: [
      { label: 'Участники', href: 'https://www.linkedin.com/directory/people' },
      { label: 'Вакансии', href: 'https://www.linkedin.com/directory/jobs' },
      { label: 'Компании', href: 'https://www.linkedin.com/directory/companies' },
      { label: 'Избранное', href: 'https://www.linkedin.com/directory/featured' },
      { label: 'Обучение', href: 'https://www.linkedin.com/directory/learning' },
      { label: 'Публикации', href: 'https://www.linkedin.com/directory/posts' },
      { label: 'Статьи', href: 'https://www.linkedin.com/directory/articles' },
      { label: 'Уч. заведения', href: 'https://www.linkedin.com/directory/schools' },
      { label: 'Новости', href: 'https://www.linkedin.com/directory/news' },
      { label: 'Рассылки', href: 'https://www.linkedin.com/directory/newsletters' },
      { label: 'Услуги', href: 'https://www.linkedin.com/directory/services' },
      { label: 'Продукты', href: 'https://www.linkedin.com/directory/products' },
      { label: 'Поиск людей', href: 'https://www.linkedin.com/directory/people-search' },
    ],
  },
];

const LEGAL: SectionLink[] = [
  { label: 'О компании', href: 'https://about.linkedin.com' },
  { label: 'Специальные возможности', href: 'https://www.linkedin.com/accessibility' },
  { label: 'Пользовательское соглашение', href: 'https://www.linkedin.com/legal/user-agreement' },
  { label: 'Политика конфиденциальности', href: 'https://www.linkedin.com/legal/privacy-policy' },
  { label: 'Политика использования файлов cookie', href: 'https://www.linkedin.com/legal/cookie-policy' },
  { label: 'Политика защиты авторских прав', href: 'https://www.linkedin.com/legal/copyright-policy' },
  { label: 'Политика торговой марки', href: 'https://brand.linkedin.com/policies' },
  { label: 'Настройки гостя', href: 'https://www.linkedin.com/psettings/guest-controls' },
  { label: 'Правила сообщества', href: 'https://www.linkedin.com/legal/professional-community-policies' },
];

export default function GuestSections() {
  const [jobsOpen, setJobsOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  return (
    <>
      <section className="bg-[#f3f2f0]">
        <PillSection
          title="Ознакомьтесь с популярным контентом в LinkedIn"
          text="Откройте для себя актуальные публикации и мнения экспертов – подобранные по темам в едином месте."
          links={TOPICS}
          allHref="https://www.linkedin.com/top-content/"
        />
      </section>

      <section>
        <PillSection
          title="Найдите подходящую вакансию или стажировку"
          links={jobsOpen ? JOBS : JOBS.slice(0, 10)}
          onMore={jobsOpen ? undefined : () => setJobsOpen(true)}
        />
      </section>

      <section className="bg-[#f1ece6] px-4 py-[64px] text-center">
        <h2 className="mb-8 text-2xl text-[#b24020] lg:text-[32px] lg:leading-[40px]">
          Разместите свою вакансию для просмотра миллионами людей
        </h2>
        <Button
          asChild
          variant="outline"
          className="h-auto rounded-3xl border-[#0a66c2] bg-transparent px-[23px] py-[11px] text-left text-base leading-normal font-semibold whitespace-normal text-[#0a66c2]! hover:bg-blue-50"
        >
          <a href="https://www.linkedin.com/talent/post-a-job">Разместить вакансию</a>
        </Button>
      </section>

      <section>
        <PillSection
          title="Откройте для себя лучшие программные инструменты"
          text="Устанавливайте контакт с покупателями, имеющими непосредственный опыт, чтобы находить для себя лучшие продукты."
          links={PRODUCTS}
          allHref="https://www.linkedin.com/products/home"
        />
      </section>

      <section>
        <PillSection
          title="Сохраняйте остроту ума с помощью игр"
          text="Сделайте перерыв и возобновите связь со своей сетью контактов с помощью быстрых ежедневных игр."
          links={GAMES}
        />
      </section>

      <section className="bg-[#f3f2f0] py-[40px] lg:py-[60px]">
        <div className="mx-auto max-w-[1160px] px-4 relative grid items-center gap-8 lg:grid-cols-[564px_450px] lg:gap-[64px]">
          <div>
            <h2 className="text-2xl text-[#b24020] lg:text-[32px] lg:leading-[40px]">{SLIDES[slide].title}</h2>
            <p className="mt-4 text-base text-black/90 lg:text-xl lg:leading-[30px]">{SLIDES[slide].text}</p>
          </div>
          <img src={SLIDES[slide].image} alt="" className="mx-auto w-full max-w-[450px]" />
          {slide > 0 && (
            <Button
              type="button"
              aria-label="Назад"
              className="absolute bottom-0 left-[16px] size-[42px] rounded-full bg-black/75 hover:bg-black lg:top-0 lg:left-[-40px] lg:my-auto"
              onClick={() => setSlide(slide - 1)}
            >
              <ChevronLeft className="size-[20px]" />
            </Button>
          )}
          {slide < SLIDES.length - 1 && (
            <Button
              type="button"
              aria-label="Далее"
              className="absolute right-[16px] bottom-0 size-[42px] rounded-full bg-black/75 hover:bg-black lg:top-0 lg:right-0 lg:my-auto"
              onClick={() => setSlide(slide + 1)}
            >
              <ChevronRight className="size-[20px]" />
            </Button>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 grid gap-12 py-[60px] lg:grid-cols-[448px_448px] lg:gap-[140px] lg:pt-[180px] lg:pb-[160px]">
        <div>
          <img src="/guest-connect.svg" alt="" className="size-[256px]" />
          <h2 className="mt-4 mb-8 text-2xl text-black/90 lg:text-[32px] lg:leading-[40px]">
            Установите контакт с людьми, которые могут помочь
          </h2>
          <Button
            asChild
            variant="outline"
            className="h-auto rounded-3xl border-black/75 bg-transparent px-[23px] py-[11px] text-left text-base leading-normal font-semibold whitespace-normal text-black/75! hover:bg-black/5"
          >
            <a href="https://www.linkedin.com/pub/dir/+/+">Найти знакомых</a>
          </Button>
        </div>
        <div>
          <img src="/guest-learn.svg" alt="" className="size-[256px]" />
          <h2 className="mt-4 mb-8 text-2xl text-black/90 lg:text-[32px] lg:leading-[40px]">
            Освойте навыки, которые необходимы для достижения успеха
          </h2>
          <details className="relative max-w-[360px]">
            <summary className="flex h-[64px] cursor-pointer list-none items-center justify-between rounded-lg border border-black/10 px-4 text-xl text-black/90">
              Выберите тему для изучения
              <ChevronDown className="size-[24px]" />
            </summary>
            <ul className="absolute inset-x-0 top-full z-[5] max-h-[300px] overflow-y-auto rounded-lg border border-black/10 bg-white py-2 shadow-lg">
              {COURSES.map((course) => (
                <li key={course.label}>
                  <a href={course.href} className="block px-4 py-2 text-base hover:bg-gray-100">
                    {course.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="relative overflow-hidden lg:h-[840px]">
        <div className="absolute inset-y-0 left-0 w-full bg-[#f3f2f0] lg:h-[718px] lg:w-1/2" />
        <div className="mx-auto max-w-[1160px] px-4 relative py-[40px] lg:pt-[140px]">
          <h2 className="max-w-[516px] text-2xl text-[#b24020] lg:text-[32px] lg:leading-[40px]">
            Кому будет полезно использовать LinkedIn?
          </h2>
          <p className="mt-2 max-w-[516px] text-base text-black/90 lg:text-xl lg:leading-[30px]">
            Любому специалисту, желающему развиваться профессионально.
          </p>
          <ul className="mt-8 flex max-w-[429px] flex-col gap-4">
            {INTENTS.map((intent) => (
              <li key={intent.label}>
                <a
                  href={intent.href}
                  className="flex items-center justify-between gap-12 bg-[#eae6df] p-4 text-base text-black/90! hover:bg-[#e0dbd2] lg:text-xl lg:leading-[30px]"
                >
                  {intent.label}
                  <ChevronRight className="size-[24px] shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <img
          src="/guest-colleagues.svg"
          alt=""
          className="relative mx-auto mb-[40px] w-[80%] lg:absolute lg:top-0 lg:left-[calc(50%+96px)] lg:mb-0 lg:w-[800px] lg:max-w-none"
        />
      </section>

      <section className="bg-linear-to-b from-white to-[#d4e6fa]">
        <div className="mx-auto max-w-[1160px] px-4 pt-[60px] lg:pt-[108px]">
          <h2 className="text-[32px] leading-tight text-black/90 lg:max-w-[900px] lg:text-[48px] lg:leading-[60px]">
            Присоединяйтесь к своим коллегам, однокурсникам и друзьям в LinkedIn
          </h2>
          <Button
            asChild
            className="mt-4 h-[48px] rounded-3xl bg-[#0a66c2] px-6 text-base font-semibold text-white! hover:bg-[#004182]"
          >
            <Link href="/register">Начать</Link>
          </Button>
        </div>
        <img src="/guest-join.svg" alt="" className="relative left-1/2 mt-4 w-[1100px] max-w-none -translate-x-1/2 lg:w-full lg:min-w-[1280px]" />
      </section>

      <footer>
        <div className="bg-[#f3f2f0]">
          <div className="mx-auto max-w-[1160px] px-4 grid grid-cols-2 gap-6 py-6 lg:grid-cols-[240px_192px_192px_192px_192px]">
            <img src="/linkedin-logo.svg" alt="LinkedIn" className="col-span-2 w-[84px] lg:col-span-1" />
            {DIRECTORY.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 text-base leading-tight font-semibold text-black/90">{group.title}</h3>
                <ul className="flex flex-col gap-[6px]">
                  {group.links.map((link) => (
                    <li key={link.label} className="leading-none">
                      <a href={link.href} className="text-sm leading-tight font-semibold text-black/60! hover:text-[#0a66c2]! hover:underline">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <ul className="mx-auto max-w-[1160px] px-4 flex flex-wrap items-center gap-x-4 gap-y-3 py-2 text-xs text-[#666666]">
          <li className="flex items-center gap-2">
            <img src="/linkedin-logo.svg" alt="LinkedIn" className="w-[56px] brightness-[0]" />© 2026 г.
          </li>
          {LEGAL.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="font-semibold hover:text-[#0a66c2]! hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}
