// OWNER: SHARED — Общее модальное окно для всего проекта (EditProfileModal, ApplyModal, CreatePost и т.д.).
'use client';

import { useEffect, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

// Универсальная модалка: закрывается по кнопке ×, клику на тёмный фон или клавише Escape
export default function Modal({ open, onClose, title, children }: ModalProps) {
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
    <div className="modal-backdrop" onClick={onClose}>
      {/* stopPropagation не даёт клику внутри самого окна закрыть модалку */}
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
