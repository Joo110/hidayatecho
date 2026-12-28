import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Languages } from 'lucide-react';
import { Link } from 'react-router-dom';
import { storeLanguage } from '@/context/languageStorage';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

export function LanguageMenu({ compact = false, className }: { compact?: boolean; className?: string }) {
  const { options, info, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 items-center gap-2 rounded-sm px-2.5 text-[0.9375rem] font-medium text-(--c-heading) transition-colors hover:bg-(--c-surface-hover)"
      >
        <Languages aria-hidden="true" className="size-[1.15rem] text-(--c-accent)" strokeWidth={1.6} />
        <span className={cn(compact && 'max-2xl:hidden')}>{info.label}</span>
        {compact && (
          <span aria-hidden="true" className="2xl:hidden">
            {info.short}
          </span>
        )}
        <span className="sr-only">
          {compact ? ` ${info.label}` : ''} — {t.common.language.choose}
        </span>
        <ChevronDown aria-hidden="true" className={cn('size-4 opacity-70 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      <div
        id={menuId}
        hidden={!open}
        className="on-light dialog-panel absolute end-0 top-full z-10 mt-2 w-60 border border-line bg-white p-1.5 shadow-raised"
      >
        <p className="px-3 pt-2 pb-2.5 text-[0.8125rem] font-semibold text-muted">{t.common.language.label}</p>
        <ul>
          {options.map((option) => (
            <li key={option.code}>
              <Link
                to={option.path}
                hrefLang={option.htmlLang}
                aria-current={option.current ? 'true' : undefined}
                onClick={() => {
                  storeLanguage(option.code);
                  setOpen(false);
                }}
                className={cn(
                  'flex h-11 items-center gap-3 rounded-sm px-3 text-[1rem] transition-colors hover:bg-navy-50',
                  option.current ? 'font-semibold text-ink' : 'text-body',
                )}
              >
                <span className="grid h-6 w-8 shrink-0 place-items-center border border-line text-[0.6875rem] font-semibold text-muted" aria-hidden="true">
                  {option.short}
                </span>
                <span className="flex-1 text-start">
                  <bdi lang={option.htmlLang}>{option.label}</bdi>
                </span>
                {option.current && <Check aria-hidden="true" className="size-4 text-gold-600" strokeWidth={2.2} />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function LanguageList({ label, className }: { label?: string; className?: string }) {
  const { options, t } = useLanguage();
  return (
    <ul aria-label={label ?? t.common.language.label} className={cn('flex flex-wrap gap-x-1 gap-y-1', className)}>
      {options.map((option) => (
        <li key={option.code}>
          <Link
            to={option.path}
            hrefLang={option.htmlLang}
            aria-current={option.current ? 'true' : undefined}
            onClick={() => storeLanguage(option.code)}
            className={cn(
              'inline-flex h-10 items-center rounded-sm border px-3.5 text-[0.9375rem] transition-colors',
              option.current
                ? 'border-(--c-accent) font-semibold text-(--c-heading)'
                : 'border-transparent text-(--c-text) hover:border-(--c-line) hover:text-(--c-heading)',
            )}
          >
            <bdi lang={option.htmlLang}>{option.label}</bdi>
          </Link>
        </li>
      ))}
    </ul>
  );
}
