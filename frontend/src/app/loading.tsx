// OWNER: SHARED — Ҳолати loading барои ҳамаи саҳифаҳо: Next онро худаш нишон медиҳад, то page.tsx маълумотро гирад.

import { useTranslations } from 'next-intl';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  const t = useTranslations('Common');

  return (
    <div role="status" className="mx-auto flex max-w-[680px] flex-col gap-4">
      <p className="sr-only">{t('loading')}</p>
      {[1, 2, 3].map((el) => (
        <Card key={el} className="gap-4 rounded-lg border border-gray-300 p-4 ring-0 md:p-6">
          <div className="flex items-center gap-3">
            <Skeleton className="size-12 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-20 w-full" />
        </Card>
      ))}
    </div>
  );
}
