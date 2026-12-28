import { Icon } from '@/components/ui/Icon';
import { useLanguage } from '@/hooks/useLanguage';
import type { ProcessStage } from '@/types';
import { cn } from '@/utils/cn';
import { joinList } from '@/utils/format';

export function StageGrid({ stages, columns = 5, outputsLabel }: { stages: ProcessStage[]; columns?: 4 | 5; outputsLabel?: string }) {
  const { tr, lang } = useLanguage();
  return (
    <ol className={cn('grid gap-x-0 gap-y-12 sm:grid-cols-2', columns === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4')}>
      {stages.map((stage, index) => (
        <li key={stage.id} className="relative pe-6 pt-9">
          <span aria-hidden="true" className="absolute inset-x-0 top-2 h-px bg-(--c-accent) opacity-50" />
          <span aria-hidden="true" className="absolute start-0 top-2 size-3.5 -translate-y-1/2 rotate-45 bg-(--c-accent)" />
          <div className="flex items-center gap-3">
            <span className="text-[1.75rem] font-semibold leading-none text-(--c-accent) tabular-nums">{String(index + 1).padStart(2, '0')}</span>
            <Icon name={stage.icon} className="size-6 text-(--c-muted)" />
          </div>
          <h3 className="mt-4 text-[1.0625rem] font-semibold text-(--c-heading)">{tr(stage.title)}</h3>
          <p className="mt-2 text-[0.9375rem] text-(--c-text)">{tr(stage.description)}</p>
          {stage.outputs && outputsLabel && (
            <p className="mt-3 text-[0.8125rem] text-(--c-muted)">
              <span className="font-semibold text-(--c-kicker)">{outputsLabel}: </span>
              {joinList(tr(stage.outputs), lang)}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

export function StageList({ stages, outputsLabel }: { stages: ProcessStage[]; outputsLabel?: string }) {
  const { tr, lang: current } = useLanguage();
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute start-[1.1875rem] top-3 bottom-3 w-px bg-(--c-accent) opacity-40" />
      {stages.map((stage, index) => (
        <li key={stage.id} className="relative flex gap-5 pb-7 last:pb-0">
          <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-(--c-accent) bg-(--c-surface) text-[0.9375rem] font-semibold text-(--c-kicker) tabular-nums">
            {index + 1}
          </span>
          <div className="pt-1.5">
            <h3 className="font-semibold text-(--c-heading)">{tr(stage.title)}</h3>
            <p className="mt-1 text-[0.9375rem] text-(--c-text)">{tr(stage.description)}</p>
            {stage.outputs && outputsLabel && (
              <p className="mt-2 text-[0.8125rem] text-(--c-muted)">
                <span className="font-semibold text-(--c-kicker)">{outputsLabel}: </span>
                {tr(stage.outputs).join(current === 'ar' ? '، ' : ', ')}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
