import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { StarMark } from '@/components/ui/Brand';
import { Icon } from '@/components/ui/Icon';
import type { IconName, InfoItem } from '@/types';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

export function CheckList({ items, columns = 1, className }: { items: string[]; columns?: 1 | 2; className?: string }) {
  return (
    <ul className={cn('grid gap-x-10 gap-y-3.5', columns === 2 && 'sm:grid-cols-2', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-(--c-text)">
          <span className="mt-1.5 grid size-5 shrink-0 place-items-center rounded-xs bg-gold-500/18 text-(--c-accent)">
            <Check aria-hidden="true" className="size-3.5" strokeWidth={2.6} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function IconTile({
  name,
  className,
  size = 'md',
  tone = 'navy',
}: {
  name: IconName;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'navy' | 'gold';
}) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center',
        tone === 'navy' ? 'bg-navy-800 text-gold-400' : 'bg-gold-500 text-navy-950',
        size === 'sm' && 'size-10',
        size === 'md' && 'size-12',
        size === 'lg' && 'size-14',
        className,
      )}
    >
      <Icon name={name} className={cn(size === 'sm' ? 'size-5' : size === 'md' ? 'size-6' : 'size-7')} />
    </span>
  );
}

export function InfoCard({ item, className, number }: { item: InfoItem; className?: string; number?: number }) {
  const { tr } = useLanguage();
  return (
    <div className={cn('relative rounded-lg border border-(--c-line) bg-(--c-surface) p-6 sm:p-7', className)}>
      <div className="flex items-center justify-between gap-4">
        <IconTile name={item.icon} />
        {number !== undefined && (
          <span className="text-[1.75rem] font-semibold leading-none text-(--c-accent) tabular-nums">{String(number).padStart(2, '0')}</span>
        )}
      </div>
      <h3 className="mt-5 text-[1.1875rem] font-semibold text-(--c-heading)">{tr(item.title)}</h3>
      <p className="mt-2.5 text-(--c-text)">{tr(item.description)}</p>
    </div>
  );
}

interface CtaBandProps {
  title: string;
  text: string;
  primary: { label: string; to: string };
  secondary?: { label: string; to: string };
}

export function CtaBand({ title, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
      <div className="container-site">
        <div className="on-dark relative isolate overflow-hidden bg-navy-800 px-6 py-12 sm:px-12 sm:py-16">
          <StarMark nodes className="pointer-events-none absolute -end-10 -bottom-16 -z-10 size-64 text-gold-500/20" strokeWidth={1} />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-h2 text-white">{title}</h2>
              <p className="mt-4 text-lead text-navy-100">{text}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink to={primary.to} variant="gold" size="lg" arrow>
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink to={secondary.to} variant="outline-light" size="lg">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DetailLayout({ main, aside }: { main: ReactNode; aside: ReactNode }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
      <div className="min-w-0">{main}</div>
      <aside className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:self-start">{aside}</aside>
    </div>
  );
}

export function SidePanel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-lg border border-line bg-navy-50 p-6', className)}>
      {title && <h2 className="mb-4 text-[1.0625rem] font-semibold text-ink">{title}</h2>}
      {children}
    </div>
  );
}

export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line py-3.5 first:pt-0 last:border-b-0 last:pb-0">
      <dt className="text-[0.875rem] text-muted">{label}</dt>
      <dd className="font-semibold text-ink">{children}</dd>
    </div>
  );
}
