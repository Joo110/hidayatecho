import { languageInfo } from '@/i18n/languages';
import type { Lang } from '@/types';

const dateFormatters = new Map<Lang, Intl.DateTimeFormat>();
const numberFormatters = new Map<Lang, Intl.NumberFormat>();

export function formatDate(iso: string, lang: Lang): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  let formatter = dateFormatters.get(lang);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(languageInfo(lang).dateLocale, { day: 'numeric', month: 'long', year: 'numeric' });
    dateFormatters.set(lang, formatter);
  }
  return formatter.format(date);
}

export function formatNumber(value: number, lang: Lang): string {
  let formatter = numberFormatters.get(lang);
  if (!formatter) {
    formatter = new Intl.NumberFormat(languageInfo(lang).numberLocale);
    numberFormatters.set(lang, formatter);
  }
  return formatter.format(value);
}

export function joinList(items: string[], lang: Lang): string {
  return items.join(languageInfo(lang).listSeparator);
}

export function plainText(value: string): string {
  return value.replace(/\u00AD/g, '');
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
