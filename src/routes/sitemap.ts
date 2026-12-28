import { capabilities } from '../data/capabilities.ts';
import { news } from '../data/news.ts';
import { products } from '../data/products.ts';
import { projects } from '../data/projects.ts';
import { trainingPrograms } from '../data/training.ts';

export const staticPaths = [
  '/',
  '/about',
  '/about/vision',
  '/about/mission',
  '/about/values',
  '/capabilities',
  '/services',
  '/networks',
  '/innovation',
  '/training',
  '/products',
  '/projects',
  '/industries',
  '/partnerships',
  '/news',
  '/careers',
  '/contact',
  '/privacy',
  '/terms',
];

export function sitePaths(): string[] {
  return [
    ...staticPaths,
    ...capabilities.map((item) => `/capabilities/${item.slug}`),
    ...trainingPrograms.map((item) => `/training/${item.slug}`),
    ...products.map((item) => `/products/${item.slug}`),
    ...projects.map((item) => `/projects/${item.slug}`),
    ...news.map((item) => `/news/${item.slug}`),
  ];
}
