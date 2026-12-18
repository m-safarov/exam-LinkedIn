// OWNER: SHARED — Интихоби забон (EN, RU, TJ): cookie locale-ро менависад ва саҳифаро нав мекунад.
'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';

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
        className="group h-10! shrink-0 gap-1 rounded-full border-transparent px-1.5 text-xs! font-semibold! text-black/60 uppercase hover:bg-blue-50 hover:text-[#0a66c2] focus-visible:border-[#0a66c2] focus-visible:ring-blue-100 data-[state=open]:bg-blue-50 data-[state=open]:text-[#0a66c2] max-sm:[&>svg]:hidden"
      >
        {/* 25 кадри Blender дар як сурат: ҳангоми hover глобус як бор тоб мехӯрад */}
        <span className="size-[30px] shrink-0 overflow-hidden">
          <img src="/photos/studio-globe.webp" alt="" className="h-full w-[750px] max-w-none ease-[steps(24)] group-hover:translate-x-[-720px] group-focus-visible:translate-x-[-720px] motion-safe:transition-transform motion-safe:duration-[1200ms]" />
        </span>
        {locale}
      </SelectTrigger>
      <SelectContent position="popper" align="end" className="border border-gray-300 bg-white p-1 ring-0">
        <SelectItem value="en" className="h-10 px-3 focus:bg-blue-50 focus:text-[#0a66c2]">English</SelectItem>
        <SelectItem value="ru" className="h-10 px-3 focus:bg-blue-50 focus:text-[#0a66c2]">Русский</SelectItem>
        <SelectItem value="tj" className="h-10 px-3 focus:bg-blue-50 focus:text-[#0a66c2]">Тоҷикӣ</SelectItem>
      </SelectContent>
    </Select>
  );
}
