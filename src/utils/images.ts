import type { ImageKey } from '@/types';

const files = import.meta.glob<string>('../assets/images/**/*.{webp,png,jpg,jpeg,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const registry = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const key = path.replace('../assets/images/', '').replace(/\.(webp|png|jpe?g|svg)$/, '');
  registry.set(key, url);
}

export function imageUrl(key: ImageKey): string {
  const url = registry.get(key);
  if (!url && import.meta.env.DEV) {
    console.warn(`[images] No file found for "${key}" in src/assets/images`);
  }
  return url ?? '';
}

export interface ResolvedImage {
  src: string;
  srcSet?: string;
}

export function resolveImage(key: ImageKey): ResolvedImage {
  const src = imageUrl(key);
  const small = registry.get(`${key}.sm`);
  return small ? { src, srcSet: `${small} 960w, ${src} 1920w` } : { src };
}

export function hasImage(key: ImageKey | undefined): boolean {
  return Boolean(key && registry.has(key));
}
