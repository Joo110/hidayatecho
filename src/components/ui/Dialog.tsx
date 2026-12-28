import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/utils/cn';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  placement?: 'center' | 'top' | 'drawer';
  tone?: 'light' | 'dark';
  className?: string;
  children: ReactNode;
  showClose?: boolean;
}

export function Dialog({ open, onClose, label, placement = 'center', tone = 'light', className, children, showClose = true }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();
  useScrollLock(open);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        'bg-transparent p-0 text-(--c-text)',
        placement === 'center' && 'm-auto w-[min(64rem,calc(100vw-2rem))]',
        placement === 'top' && 'mx-auto mt-[8vh] mb-auto w-[min(44rem,calc(100vw-2rem))]',
        placement === 'drawer' && 'drawer my-0 ms-auto me-0 h-dvh max-h-dvh w-[min(26rem,100vw)]',
      )}
    >
      {open && (
        <div
          className={cn(
            'relative',
            placement !== 'drawer' && 'dialog-panel rounded-lg shadow-raised',
            placement !== 'drawer' && (tone === 'light' ? 'bg-white' : 'on-dark bg-navy-950'),
            placement === 'drawer' && 'h-full',
            className,
          )}
        >
          {showClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.actions.close}
              className="absolute end-3 top-3 z-10 grid size-10 place-items-center rounded-md text-(--c-muted) transition-colors hover:bg-(--c-surface-hover) hover:text-(--c-heading)"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
          {children}
        </div>
      )}
    </dialog>
  );
}
