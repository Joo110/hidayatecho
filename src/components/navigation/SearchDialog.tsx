import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { useLanguage } from '@/hooks/useLanguage';
import { search } from '@/utils/search';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const { t } = useLanguage();
  return (
    <Dialog open={open} onClose={onClose} label={t.common.search.title} placement="top">
      <SearchPanel onClose={onClose} />
    </Dialog>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const { t, tr, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const copy = t.common.search;

  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, []);

  const trimmed = query.trim();
  const results = useMemo(() => (trimmed ? search(trimmed, lang, t, tr) : []), [trimmed, lang, t, tr]);

  return (
    <div className="p-5 sm:p-6">
      <label htmlFor="site-search" className="block text-[1.0625rem] font-semibold text-ink">
        {copy.title}
      </label>
      <div className="relative mt-3">
        <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef}
          id="site-search"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={copy.placeholder}
          aria-describedby="site-search-status"
          className="h-13 w-full rounded-md border border-navy-200 bg-white ps-12 pe-4 text-ink placeholder:text-muted focus:border-royal-600"
        />
      </div>

      <p id="site-search-status" role="status" aria-live="polite" className="mt-3 text-[0.875rem] text-muted">
        {!trimmed && copy.hint}
        {trimmed && results.length > 0 && `${results.length} ${copy.results}`}
        {trimmed && results.length === 0 && `${copy.noResults} «${trimmed}». ${copy.noResultsHint}`}
      </p>

      {results.length > 0 && (
        <ul className="mt-4 max-h-[52vh] divide-y divide-line overflow-y-auto overscroll-contain border-t border-line">
          {results.map((result) => (
            <li key={`${result.type}-${result.to}`}>
              <AppLink to={result.to} onClick={onClose} className="group flex flex-col gap-1.5 px-1 py-4 hover:bg-navy-50 sm:px-3">
                <span className="flex items-center gap-3">
                  <Badge tone="gold">{copy.types[result.type]}</Badge>
                  <span className="font-semibold text-ink group-hover:text-royal-600">{result.title}</span>
                </span>
                <span className="line-clamp-2 text-[0.9375rem] text-body">{result.text}</span>
              </AppLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
