import type { Lang, Localized } from '@/types';
import { ar, type Dictionary } from './ar';
import { en } from './en';

export type Catalog = Record<string, string>;

export interface LanguageBundle {
  dictionary: Dictionary;
  catalog: Catalog | null;
}

export type LazyLanguage = Exclude<Lang, 'ar' | 'en'>;

const eager: Record<Exclude<Lang, LazyLanguage>, LanguageBundle> = {
  ar: { dictionary: ar, catalog: null },
  en: { dictionary: en, catalog: null },
};

const loaders: Record<LazyLanguage, () => Promise<{ bundle: LanguageBundle }>> = {
  zh: () => import('./zh'),
  de: () => import('./de'),
  fr: () => import('./fr'),
};

const pending = new Map<LazyLanguage, Promise<LanguageBundle>>();

export function isLazyLanguage(lang: Lang): lang is LazyLanguage {
  return lang !== 'ar' && lang !== 'en';
}

export function eagerBundle(lang: Exclude<Lang, LazyLanguage>): LanguageBundle {
  return eager[lang];
}

export function loadBundle(lang: LazyLanguage): Promise<LanguageBundle> {
  let request = pending.get(lang);
  if (!request) {
    request = loaders[lang]().then((module) => module.bundle);
    pending.set(lang, request);
  }
  return request;
}

const reported = new Set<string>();

function lookup(text: string, catalog: Catalog): string {
  const hit = catalog[text];
  if (hit !== undefined) return hit;
  if (import.meta.env.DEV && text.trim() && !reported.has(text)) {
    reported.add(text);
    console.warn(`[i18n] Missing translation for: ${text}`);
  }
  return text;
}

export function localize<T>(value: Localized<T>, lang: Lang, catalog: Catalog | null): T {
  if (lang === 'ar') return value.ar;
  const source = value.en;
  if (lang === 'en' || !catalog) return source;
  if (typeof source === 'string') return lookup(source, catalog) as T;
  if (Array.isArray(source)) return source.map((item) => (typeof item === 'string' ? lookup(item, catalog) : item)) as T;
  return source;
}

export type { Dictionary };
