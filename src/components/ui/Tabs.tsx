import { useRef, type KeyboardEvent } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  label: string;
  idBase: string;
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function Tabs<T extends string>({ label, idBase, options, value, onChange, className }: TabsProps<T>) {
  const { isRtl } = useLanguage();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = isRtl ? 'ArrowRight' : 'ArrowLeft';
    let next = index;
    if (event.key === forward) next = (index + 1) % options.length;
    else if (event.key === backward) next = (index - 1 + options.length) % options.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = options.length - 1;
    else return;
    event.preventDefault();
    const option = options[next];
    onChange(option.id);
    refs.current[option.id]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={cn('scrollbar-none flex gap-1 overflow-x-auto border-b border-(--c-line)', className)}>
      {options.map((option, index) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            ref={(element) => {
              refs.current[option.id] = element;
            }}
            type="button"
            role="tab"
            id={`${idBase}-tab-${option.id}`}
            aria-selected={selected}
            aria-controls={`${idBase}-panel-${option.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(event) => move(event, index)}
            className={cn(
              'relative -mb-px shrink-0 border-b-2 px-4 py-3.5 font-semibold transition-colors sm:px-5',
              selected ? 'border-(--c-accent) text-(--c-heading)' : 'border-transparent text-(--c-muted) hover:text-(--c-heading)',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

interface FilterChipsProps<T extends string> {
  label: string;
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function FilterChips<T extends string>({ label, options, value, onChange, className }: FilterChipsProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap items-center gap-2', className)}>
      <span className="me-1 text-[0.9375rem] font-semibold text-(--c-muted)">{label}</span>
      {options.map((option) => {
        const pressed = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(option.id)}
            className={cn(
              'h-10 rounded-md border px-4 text-[0.9375rem] font-semibold transition-colors',
              pressed
                ? 'border-navy-800 bg-navy-800 text-white'
                : 'border-(--c-line) bg-(--c-surface) text-(--c-text) hover:border-navy-400 hover:text-(--c-heading)',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
