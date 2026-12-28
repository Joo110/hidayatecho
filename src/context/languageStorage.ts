import type { Lang } from '@/types';

export const STORAGE_KEY = 'hidaya-techo.language';

export function storeLanguage(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    return;
  }
}
