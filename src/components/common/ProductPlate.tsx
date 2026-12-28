import { IconTile } from '@/components/common/Blocks';
import { TraceLine } from '@/components/ui/Brand';
import { Icon } from '@/components/ui/Icon';
import { SmartImage } from '@/components/ui/SmartImage';
import { useLanguage } from '@/hooks/useLanguage';
import type { Product } from '@/types';
import { cn } from '@/utils/cn';
import { hasImage, imageUrl } from '@/utils/images';

export function ProductPlate({ product, className }: { product: Product; className?: string }) {
  const { tr } = useLanguage();
  const cover = product.images[0]?.key ?? product.image;
  return (
    <div className={cn('on-dark relative isolate flex flex-col justify-end overflow-hidden bg-navy-900 p-7 sm:p-10', className)}>
      {hasImage(cover) ? (
        <>
          <SmartImage image={cover ?? ''} alt="" fill className="-z-20" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
        </>
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-linear-to-br from-navy-800 to-navy-950" />
          <TraceLine className="absolute inset-x-0 top-[38%] -z-10 text-gold-500/40" />
          <Icon name={product.icon} strokeWidth={0.6} className="absolute -end-6 -top-6 -z-10 size-56 text-white/7" />
        </>
      )}
      {hasImage(product.logo) ? (
        <img src={imageUrl(product.logo ?? '')} alt="" className="h-14 w-auto self-start" />
      ) : (
        <IconTile name={product.icon} size="lg" tone="gold" />
      )}
      <p className="mt-6 text-h3 text-white">{tr(product.name)}</p>
    </div>
  );
}
