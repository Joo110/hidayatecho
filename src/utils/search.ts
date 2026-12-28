import { capabilities } from '@/data/capabilities';
import { industries } from '@/data/industries';
import { news } from '@/data/news';
import { products } from '@/data/products';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { trainingPrograms } from '@/data/training';
import type { Dictionary } from '@/translations';
import type { Lang, Localized } from '@/types';

export type SearchType = 'page' | 'capability' | 'service' | 'training' | 'product' | 'project' | 'industry' | 'news';

export interface SearchEntry {
  type: SearchType;
  title: string;
  text: string;
  to: string;
}

export interface SearchResult extends SearchEntry {
  score: number;
}

export function normalize(value: string): string {
  return value
    .replace(/\u00AD/g, '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0626/g, '\u064A')
    .replace(/[^\p{L}\p{N}\s.#+]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const pagePaths = {
  about: '/about',
  vision: '/about/vision',
  mission: '/about/mission',
  values: '/about/values',
  capabilities: '/capabilities',
  services: '/services',
  networks: '/networks',
  innovation: '/innovation',
  training: '/training',
  products: '/products',
  projects: '/projects',
  industries: '/industries',
  partnerships: '/partnerships',
  news: '/news',
  careers: '/careers',
  contact: '/contact',
} as const;

type Translate = <T>(value: Localized<T>) => T;

const caches = new Map<Lang, SearchEntry[]>();

function buildIndex(dictionary: Dictionary, tr: Translate): SearchEntry[] {
  const pages = (Object.keys(pagePaths) as (keyof typeof pagePaths)[]).map<SearchEntry>((key) => ({
    type: 'page',
    title: dictionary.pages[key].title,
    text: dictionary.pages[key].lead,
    to: pagePaths[key],
  }));
  return [
    ...pages,
    ...capabilities.map<SearchEntry>((item) => ({
      type: 'capability',
      title: tr(item.title),
      text: `${tr(item.summary)} ${tr(item.scope).join(' ')}`,
      to: `/capabilities/${item.slug}`,
    })),
    ...services.map<SearchEntry>((item) => ({
      type: 'service',
      title: tr(item.title),
      text: `${tr(item.summary)} ${tr(item.points).join(' ')}`,
      to: `/services#${item.slug}`,
    })),
    ...trainingPrograms.map<SearchEntry>((item) => ({
      type: 'training',
      title: tr(item.title),
      text: `${tr(item.summary)} ${tr(item.topics).join(' ')}`,
      to: `/training/${item.slug}`,
    })),
    ...products.map<SearchEntry>((item) => ({
      type: 'product',
      title: tr(item.name),
      text: `${tr(item.tagline)} ${tr(item.features).join(' ')}`,
      to: `/products/${item.slug}`,
    })),
    ...projects.map<SearchEntry>((item) => ({
      type: 'project',
      title: tr(item.title),
      text: `${tr(item.client)} ${tr(item.overview).join(' ')}`,
      to: `/projects/${item.slug}`,
    })),
    ...industries.map<SearchEntry>((item) => ({
      type: 'industry',
      title: tr(item.title),
      text: `${tr(item.description)} ${tr(item.offerings).join(' ')}`,
      to: `/industries#${item.slug}`,
    })),
    ...news.map<SearchEntry>((item) => ({
      type: 'news',
      title: tr(item.title),
      text: tr(item.summary),
      to: `/news/${item.slug}`,
    })),
  ];
}

export function search(query: string, lang: Lang, dictionary: Dictionary, tr: Translate, limit = 12): SearchResult[] {
  const words = normalize(query).split(' ').filter(Boolean);
  if (words.length === 0) return [];

  let index = caches.get(lang);
  if (!index) {
    index = buildIndex(dictionary, tr);
    caches.set(lang, index);
  }

  const results: SearchResult[] = [];
  for (const entry of index) {
    const title = normalize(entry.title);
    const text = normalize(entry.text);
    let score = 0;
    let matchedAll = true;
    for (const word of words) {
      const inTitle = title.includes(word);
      const inText = text.includes(word);
      if (!inTitle && !inText) {
        matchedAll = false;
        break;
      }
      if (inTitle) score += title.startsWith(word) ? 6 : 4;
      if (inText) score += 1;
    }
    if (matchedAll) results.push({ ...entry, score });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
