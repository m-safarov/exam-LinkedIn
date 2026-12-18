// OWNER: SHARED — Интихоби забон (EN, RU, TJ): cookie locale-ро менависад ва саҳифаро нав мекунад.
'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';

const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'ru', label: 'Русский' },
  { value: 'tj', label: 'Тоҷикӣ' },
];

export default function SelectLanguage() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const router = useRouter();

  const handleChange = (value: string) => {
    document.cookie = `locale=${value}; path=/`;
    router.refresh();
  };

  return (
    <Select value={locale} onValueChange={handleChange}>
      <SelectTrigger
        aria-label={t('language')}
        className="group h-10! shrink-0 gap-1 rounded-full border-transparent px-1.5 text-xs! font-semibold! text-black/60 uppercase transition-all hover:bg-blue-50 hover:text-[#0a66c2] focus-visible:border-[#0a66c2] focus-visible:ring-blue-100 data-[state=open]:bg-blue-50 data-[state=open]:text-[#0a66c2] motion-safe:active:scale-[0.92] max-sm:[&>svg]:hidden"
      >
        {/* 49 кадри Blender дар як сурат: 0-24 парчами нав тоб хӯрда меояд, 24-48 ҳангоми hover ва кушодан мавҷ мезанад */}
        <span className="h-8 w-10 shrink-0 overflow-hidden">
          <img
            key={locale}
            src={`/photos/studio-flag-${locale}.webp`}
            alt=""
            className="h-full w-[1960px] max-w-none translate-x-[-960px] ease-[steps(24)] [--tw-enter-translate-x:960px] group-hover:translate-x-[-1920px] group-data-[state=open]:translate-x-[-1920px] motion-safe:animate-[enter_1200ms_steps(24)_both] motion-safe:transition-transform motion-safe:duration-[1200ms]"
          />
        </span>
        {locale}
      </SelectTrigger>
      <SelectContent position="popper" align="end" className="border border-gray-300 bg-white p-1 ring-0">
        {LANGUAGES.map((el) => (
          <SelectItem key={el.value} value={el.value} className="group h-11 px-2 focus:bg-blue-50 focus:text-[#0a66c2]">
            <span className="h-8 w-10 shrink-0 overflow-hidden">
              <img
                src={`/photos/studio-flag-${el.value}.webp`}
                alt=""
                className="h-full w-[1960px] max-w-none translate-x-[-960px] ease-[steps(24)] group-focus:translate-x-[-1920px] motion-safe:transition-transform motion-safe:duration-[1200ms]"
              />
            </span>
            {el.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
