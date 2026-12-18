// OWNER: SHARED — Як қисми саҳифаи меҳмон: сарлавҳа ва рӯйхати link-ҳо.

import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type SectionLink = { label: string; href: string };

interface PillSectionProps {
  title: string;
  text?: string;
  links: SectionLink[];
  allHref?: string;
  onMore?: () => void;
}

export default function PillSection({ title, text, links, allHref, onMore }: PillSectionProps) {
  const t = useTranslations('Auth');
  const linkText = useTranslations('Links');

  return (
    <div className="mx-auto grid max-w-[1128px] gap-5 px-4 py-8 md:grid-cols-[2fr_3fr] md:gap-12 lg:py-12">
      <div>
        <h2 className="text-xl font-semibold text-black/90">{title}</h2>
        {text && <p className="mt-2 text-sm leading-6 text-black/60">{text}</p>}
      </div>
      <div>
        <ul className="flex flex-wrap gap-2">
          {links.map((el) => (
            <li key={el.label}>
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-10 rounded-full border-gray-300 px-4 py-2 text-left text-sm! font-semibold! whitespace-normal text-black/90! hover:bg-gray-50"
              >
                <a href={el.href}>{linkText(el.label)}</a>
              </Button>
            </li>
          ))}
          {allHref && (
            <li>
              <Button
                asChild
                variant="outline"
                className="h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
              >
                <a href={allHref}>{t('showAll')}</a>
              </Button>
            </li>
          )}
        </ul>
        {onMore && (
          <Button
            type="button"
            variant="outline"
            className="mt-3 h-10 rounded-full border-[#0a66c2] px-4 font-semibold! text-[#0a66c2]! hover:bg-blue-50"
            onClick={onMore}
          >
            {t('showMore')}
            <ChevronDown className="size-[16px]" />
          </Button>
        )}
      </div>
    </div>
  );
}
