import { cn } from '@/utils/cn';
import { resolveImage } from '@/utils/images';

interface SmartImageProps {
  image: string;
  alt: string;
  aspect?: string;
  fill?: boolean;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  mirror?: boolean;
  fit?: 'cover' | 'contain';
}

export function SmartImage({
  image,
  alt,
  aspect,
  fill = false,
  className,
  imgClassName,
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  mirror = false,
  fit = 'cover',
}: SmartImageProps) {
  const { src, srcSet } = resolveImage(image);
  return (
    <div className={cn(fill ? 'absolute inset-0' : 'relative', 'overflow-hidden bg-navy-900', aspect, className)}>
      {src && (
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          className={cn(
            'absolute inset-0 size-full',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            mirror && '-scale-x-100',
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
