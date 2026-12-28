import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BadgeTone = 'gold' | 'navy' | 'outline' | 'light' | 'success';

const tones: Record<BadgeTone, string> = {
  gold: 'bg-gold-100 text-gold-800',
  navy: 'bg-navy-800 text-white',
  outline: 'border border-(--c-line) text-(--c-text)',
  light: 'bg-white/12 text-white backdrop-blur-sm',
  success: 'bg-success-50 text-success-600',
};

export function Badge({ tone = 'gold', className, children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[0.8125rem] font-semibold leading-none', tones[tone], className)}>
      {children}
    </span>
  );
}
