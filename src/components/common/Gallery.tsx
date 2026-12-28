import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { SmartImage } from '@/components/ui/SmartImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { ImageRef } from '@/types';
import { cn } from '@/utils/cn';
import { resolveImage } from '@/utils/images';

export function Gallery({ images, label }: { images: ImageRef[]; label: string }) {
  const { t, tr } = useLanguage();
  const [active, setActive] = useState<ImageRef | null>(null);

  return (
    <>
      <ul aria-label={label} className={cn('grid gap-5', images.length > 1 && 'sm:grid-cols-2')}>
        {images.map((image) => (
          <li key={image.key}>
            <button
              type="button"
              onClick={() => setActive(image)}
              aria-label={`${t.common.actions.enlarge}: ${tr(image.alt)}`}
              className="group relative block w-full overflow-hidden rounded-lg border border-line"
            >
              <SmartImage image={image.key} alt="" aspect="aspect-[16/9]" imgClassName="object-top transition-transform duration-700 ease-soft group-hover:scale-[1.03]" sizes="(min-width: 1024px) 60vw, 100vw" />
              <span className="absolute end-3 bottom-3 grid size-10 place-items-center rounded-md bg-navy-950/75 text-white backdrop-blur-sm">
                <Maximize2 aria-hidden="true" className="size-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={active !== null} onClose={() => setActive(null)} label={active ? tr(active.alt) : label} tone="dark" className="overflow-hidden">
        {active && (
          <figure>
            <img src={resolveImage(active.key).src} alt={tr(active.alt)} className="max-h-[80vh] w-full object-contain" />
            <figcaption className="px-5 py-4 pe-16 text-[0.9375rem] text-navy-100">{tr(active.alt)}</figcaption>
          </figure>
        )}
      </Dialog>
    </>
  );
}
