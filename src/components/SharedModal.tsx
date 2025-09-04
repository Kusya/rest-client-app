import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ReactNode, KeyboardEvent } from 'react';

import { XMark } from '@/components/svgs';

import { getFocusable } from '@/utils/getFocusable';

export interface SharedModalProps {
  isOpen: boolean;
  handleClose: () => void;
  title?: string;
  children: ReactNode;
}

export const SharedModal = ({
  isOpen,
  handleClose,
  title,
  children,
}: SharedModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;

    modal?.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      handleClose();
    }

    if (event.key === 'Tab') {
      const focusable = getFocusable(contentRef.current);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (
        event.shiftKey &&
        (active === first || !contentRef.current?.contains(active))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (active === last || !contentRef.current?.contains(active))
      ) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const modal = (
    <div
      ref={modalRef}
      tabIndex={-1}
      onClick={handleClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
    >
      <div
        ref={contentRef}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="bg-popover-foreground relative mx-2 max-h-[80%] w-full max-w-3xl overflow-y-scroll border-2 p-4"
      >
        <button
          role="button"
          aria-label="Close modal"
          onClick={handleClose}
          className="absolute top-1 right-1"
        >
          <XMark className="h-4 w-4 stroke-white" />
        </button>

        {title && <h2 id="modal-title">{title}</h2>}
        <div>{children}</div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
