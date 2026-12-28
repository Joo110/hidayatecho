import { createContext } from 'react';
import type { LanguageInfo } from '@/i18n/languages';
import type { Dictionary } from '@/translations';
import type { Dir, Lang, Localized } from '@/types';

export interface LanguageOption extends LanguageInfo {
  path: string;
  current: boolean;
}

export interface LanguageContextValue {
  lang: Lang;
  dir: Dir;
  isRtl: boolean;
  info: LanguageInfo;
  t: Dictionary;
  tr: <T>(value: Localized<T>) => T;
  href: (path: string) => string;
  options: LanguageOption[];
  setLang: (lang: Lang) => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
