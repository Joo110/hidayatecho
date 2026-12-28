export type LanguageCode = 'ar' | 'en' | 'zh' | 'de' | 'fr';

export interface LanguageInfo {
  code: LanguageCode;
  prefix: string;
  htmlLang: string;
  dir: 'rtl' | 'ltr';
  label: string;
  short: string;
  ogLocale: string;
  dateLocale: string;
  numberLocale: string;
  listSeparator: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = 'ar';

export const LANGUAGES: LanguageInfo[] = [
  { code: 'ar', prefix: '', htmlLang: 'ar', dir: 'rtl', label: 'العربية', short: 'ع', ogLocale: 'ar_SA', dateLocale: 'ar-SA-u-ca-gregory-nu-latn', numberLocale: 'ar-SA-u-nu-latn', listSeparator: '، ' },
  { code: 'en', prefix: '/en', htmlLang: 'en', dir: 'ltr', label: 'English', short: 'EN', ogLocale: 'en_US', dateLocale: 'en-GB', numberLocale: 'en-US', listSeparator: ', ' },
  { code: 'zh', prefix: '/zh', htmlLang: 'zh-Hans', dir: 'ltr', label: '简体中文', short: '中', ogLocale: 'zh_CN', dateLocale: 'zh-CN', numberLocale: 'zh-CN', listSeparator: '、' },
  { code: 'de', prefix: '/de', htmlLang: 'de', dir: 'ltr', label: 'Deutsch', short: 'DE', ogLocale: 'de_DE', dateLocale: 'de-DE', numberLocale: 'de-DE', listSeparator: ', ' },
  { code: 'fr', prefix: '/fr', htmlLang: 'fr', dir: 'ltr', label: 'Français', short: 'FR', ogLocale: 'fr_FR', dateLocale: 'fr-FR', numberLocale: 'fr-FR', listSeparator: ', ' },
];

export function languageInfo(code: LanguageCode): LanguageInfo {
  return LANGUAGES.find((item) => item.code === code) ?? LANGUAGES[0];
}

export function isLanguageCode(value: unknown): value is LanguageCode {
  return LANGUAGES.some((item) => item.code === value);
}

export function languageFromPath(pathname: string): LanguageCode {
  const match = LANGUAGES.find((item) => item.prefix && (pathname === item.prefix || pathname.startsWith(`${item.prefix}/`)));
  return match ? match.code : DEFAULT_LANGUAGE;
}

export function withLanguage(path: string, code: LanguageCode): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const { prefix } = languageInfo(code);
  if (!prefix) return clean;
  return clean === '/' ? prefix : `${prefix}${clean}`;
}

export function withoutLanguage(pathname: string): string {
  const { prefix } = languageInfo(languageFromPath(pathname));
  if (!prefix) return pathname;
  return pathname.slice(prefix.length) || '/';
}
