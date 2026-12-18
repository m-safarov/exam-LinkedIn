// OWNER: SHARED — Общее модальное окно для всего проекта (EditProfileModal, ApplyModal, CreatePost и т.д.).
'use client';

import { useEffect, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

// Универсальная модалка: закрывается по кнопке ×, клику на тёмный фон или клавише Escape
export default function Modal({ open, onClose, title, children }: ModalProps) {
  const t = useTranslations('Common');
  // Пока модалка открыта — слушаем нажатие Escape и закрываем окно; при закрытии снимаем слушатель
  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Если модалка закрыта — ничего не показываем
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4" onClick={onClose}>
      {/* stopPropagation не даёт клику внутри самого окна закрыть модалку */}
      <Card className="max-h-[90dvh] w-full max-w-[560px] gap-0 overflow-y-auto rounded-lg border border-gray-300 p-0 ring-0" role="dialog" aria-label={title} aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b-[1px] border-gray-200 bg-white px-4 py-3 md:px-6">
          <h2 className="text-xl font-semibold text-black/90">{title}</h2>
          <Button type="button" variant="ghost" size="icon-lg" className="rounded-full text-black/60" onClick={onClose} aria-label={t('close')}>
            <X className="size-[16px]" />
          </Button>
        </div>
        <div className="p-4 md:p-6">{children}</div>
      </Card>
    </div>
  );
}
