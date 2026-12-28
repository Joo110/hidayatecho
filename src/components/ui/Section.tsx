import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { TraceMark } from './Brand';

export type SectionTone = 'white' | 'paper' | 'sand' | 'navy' | 'deep';

const tones: Record<SectionTone, string> = {
  white: 'bg-white',
  paper: 'bg-navy-50',
  sand: 'bg-sand-50',
  navy: 'on-dark bg-navy-800',
  deep: 'on-dark bg-navy-950',
};

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  compact?: boolean;
  bleed?: boolean;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}

export function Section({ id, tone = 'white', compact = false, bleed = false, className, children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative isolate', tones[tone], compact ? 'py-16 sm:py-20' : 'py-20 sm:py-28 lg:py-36', className)}
    >
      {bleed ? children : <div className="container-site">{children}</div>}
    </section>
  );
}

export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-3 text-[1rem] font-semibold text-(--c-kicker)', className)}>
      <TraceMark />
      <span>{children}</span>
    </p>
  );
}

interface SectionHeadingProps {
  id?: string;
  kicker?: string;
  title: string;
  text?: string;
  action?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'h2' | 'h3';
  gap?: 'none' | 'sm' | 'md' | 'lg';
  layout?: 'stack' | 'split';
  className?: string;
}

const headingGaps = { none: '', sm: 'mb-8', md: 'mb-12', lg: 'mb-14 lg:mb-20' };

export function SectionHeading({
  id,
  kicker,
  title,
  text,
  action,
  as: Tag = 'h2',
  size = 'h2',
  gap = 'lg',
  layout = 'stack',
  className,
}: SectionHeadingProps) {
  const heading = (
    <Tag id={id} className={cn(size === 'h2' ? 'text-h2' : 'text-h3', 'text-balance text-(--c-heading)')}>
      {title}
    </Tag>
  );

  if (layout === 'split') {
    return (
      <div className={cn('grid gap-x-16 gap-y-8 lg:grid-cols-12', headingGaps[gap], className)}>
        <div className="lg:col-span-7">
          {kicker && <Kicker className="mb-6">{kicker}</Kicker>}
          {heading}
        </div>
        <div className="flex flex-col items-start justify-end gap-7 lg:col-span-5">
          {text && <p className="text-lead text-(--c-text)">{text}</p>}
          {action}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16', headingGaps[gap], className)}>
      <div className="max-w-4xl">
        {kicker && <Kicker className="mb-6">{kicker}</Kicker>}
        {heading}
        {text && <p className="mt-6 max-w-3xl text-lead text-(--c-text)">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
