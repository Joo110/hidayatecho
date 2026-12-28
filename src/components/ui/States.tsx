import type { ReactNode } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';
import { StarMark } from './Brand';

export function EmptyState({ title, text, action, className }: { title: string; text?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center rounded-lg border border-(--c-line) bg-(--c-surface) px-6 py-14 text-center', className)}>
      <StarMark nodes className="mb-6 size-16 text-(--c-accent)" strokeWidth={2} />
      <h3 className="text-h3 text-(--c-heading)">{title}</h3>
      {text && <p className="mt-3 max-w-xl text-(--c-text)">{text}</p>}
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <StarMark className={cn('size-10 animate-spin-slow text-gold-500', className)} strokeWidth={3} />;
}

export function PageLoader() {
  const { t } = useLanguage();
  return (
    <div role="status" aria-live="polite" className="flex min-h-[70vh] flex-col items-center justify-center gap-5 bg-navy-950 text-navy-200">
      <Spinner className="size-12" />
      <span className="text-[0.9375rem]">{t.common.a11y.loading}</span>
    </div>
  );
}
