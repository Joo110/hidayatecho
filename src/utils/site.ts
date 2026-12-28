import { languageFromPath, withLanguage, withoutLanguage } from '@/i18n/languages';
import type { Lang } from '@/types';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://hidayatecho.com').replace(/\/+$/, '');

export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const SHOW_CONTENT_NOTES = import.meta.env.VITE_SHOW_CONTENT_NOTES !== 'false';

export function localizePath(path: string, lang: Lang): string {
  return withLanguage(path, lang);
}

export function stripLang(pathname: string): string {
  return withoutLanguage(pathname);
}

export function langFromPath(pathname: string): Lang {
  return languageFromPath(pathname);
}

export function absoluteUrl(path: string, lang: Lang): string {
  const localized = localizePath(path, lang);
  return `${SITE_URL}${BASE_PATH}${localized === '/' ? '/' : localized}`;
}

export function publicUrl(file: string): string {
  return `${BASE_PATH}/${file.replace(/^\/+/, '')}`;
}

export function isExternal(to: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(to);
}
