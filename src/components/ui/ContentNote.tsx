import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';
import { SHOW_CONTENT_NOTES } from '@/utils/site';

export function ContentNote({ className, children }: { className?: string; children: ReactNode }) {
  const { t } = useLanguage();
  if (!SHOW_CONTENT_NOTES) return null;
  return (
    <aside
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-md border border-dashed border-notice-600/50 bg-notice-50 px-4 py-3.5 text-[0.9375rem] leading-relaxed text-notice-600',
        className,
      )}
    >
      <Info aria-hidden="true" className="mt-1 size-4.5 shrink-0" strokeWidth={1.8} />
      <p>
        <strong className="font-semibold">{t.common.notes.label}: </strong>
        {children}
      </p>
    </aside>
  );
}
