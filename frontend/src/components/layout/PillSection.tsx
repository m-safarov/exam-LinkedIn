// OWNER: SHARED — Як қисми саҳифаи меҳмон: сарлавҳа ва рӯйхати link-ҳо.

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
  return (
    <div className="mx-auto max-w-[1160px] px-4 grid gap-6 py-[40px] lg:grid-cols-[429px_565px] lg:gap-[72px] lg:py-[60px]">
      <div>
        <h2 className="text-2xl text-black/90 lg:text-[32px] lg:leading-[40px]">{title}</h2>
        {text && <p className="mt-3 text-base text-black/90 lg:text-xl lg:leading-[30px]">{text}</p>}
      </div>
      <div>
        <ul className="flex flex-wrap gap-x-2 gap-y-3">
          {links.map((link) => (
            <li key={link.label}>
              <Button
                asChild
                variant="outline"
                className="h-auto rounded-3xl border-black/75 bg-transparent px-[23px] py-[11px] text-left text-base leading-normal font-semibold whitespace-normal text-black/75! hover:bg-black/5"
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            </li>
          ))}
          {allHref && (
            <li>
              <Button
                asChild
                variant="outline"
                className="h-auto rounded-3xl border-[#0a66c2] bg-transparent px-[23px] py-[11px] text-left text-base leading-normal font-semibold whitespace-normal text-[#0a66c2]! hover:bg-blue-50"
              >
                <a href={allHref}>Показать все</a>
              </Button>
            </li>
          )}
        </ul>
        {onMore && (
          <Button
            type="button"
            variant="outline"
            className="mt-5 h-[36px] gap-1 rounded-3xl border-black/75 bg-transparent px-4 text-sm! font-semibold! text-black/75 hover:bg-black/5"
            onClick={onMore}
          >
            Показать еще
            <ChevronDown className="size-[16px]" />
          </Button>
        )}
      </div>
    </div>
  );
}
