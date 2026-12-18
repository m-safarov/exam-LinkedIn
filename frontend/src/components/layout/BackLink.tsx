// OWNER: SHARED — Тугмаи «Назад» ба лента.
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BackLink() {
  const t = useTranslations('Common');

  return (
    <Button asChild variant="outline" className="h-10 self-start rounded-full border-gray-300 px-4 font-semibold! hover:bg-blue-50">
      <Link href="/feed">
        <ArrowLeft /> {t('back')}
      </Link>
    </Button>
  );
}
