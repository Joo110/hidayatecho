import { use, useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_LANGUAGE, isLanguageCode, languageInfo, LANGUAGES } from '@/i18n/languages';
import { eagerBundle, isLazyLanguage, loadBundle, localize } from '@/translations';
import type { Lang, Localized } from '@/types';
import { isExternal, langFromPath, localizePath, stripLang } from '@/utils/site';
import { storeLanguage, STORAGE_KEY } from './languageStorage';
import { LanguageContext, type LanguageContextValue } from './LanguageContext';

const SESSION_KEY = 'hidaya-techo.language-applied';

function readStoredLanguage(): Lang | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isLanguageCode(value) ? value : null;
  } catch {
    return null;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = langFromPath(location.pathname);
  const info = languageInfo(lang);
  const bundle = isLazyLanguage(lang) ? use(loadBundle(lang)) : eagerBundle(lang);

  useEffect(() => {
    document.documentElement.lang = info.htmlLang;
    document.documentElement.dir = info.dir;
  }, [info]);

  const arrival = useRef({ pathname: location.pathname, rest: location.search + location.hash });
  useEffect(() => {
    let applied = false;
    try {
      applied = window.sessionStorage.getItem(SESSION_KEY) === '1';
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      applied = true;
    }
    const { pathname, rest } = arrival.current;
    const stored = readStoredLanguage();
    if (!applied && stored && stored !== DEFAULT_LANGUAGE && langFromPath(pathname) === DEFAULT_LANGUAGE) {
      navigate(localizePath(stripLang(pathname), stored) + rest, { replace: true });
    }
  }, [navigate]);

  const bare = stripLang(location.pathname);
  const rest = location.search + location.hash;

  const setLang = useCallback(
    (next: Lang) => {
      storeLanguage(next);
      if (next !== lang) navigate(localizePath(bare, next) + rest);
    },
    [bare, lang, navigate, rest],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir: info.dir,
      isRtl: info.dir === 'rtl',
      info,
      t: bundle.dictionary,
      tr: <T,>(localized: Localized<T>) => localize(localized, lang, bundle.catalog),
      href: (path: string) => (isExternal(path) ? path : localizePath(path, lang)),
      options: LANGUAGES.map((item) => ({ ...item, path: localizePath(bare, item.code) + rest, current: item.code === lang })),
      setLang,
    }),
    [bare, bundle, info, lang, rest, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
