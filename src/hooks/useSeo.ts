import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { company } from '@/data/company';
import { DEFAULT_LANGUAGE, LANGUAGES } from '@/i18n/languages';
import type { Lang, Localized } from '@/types';
import { plainText } from '@/utils/format';
import { absoluteUrl, BASE_PATH, SITE_URL, stripLang } from '@/utils/site';
import { useLanguage } from './useLanguage';

export interface SeoOptions {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    if (hreflang) element.setAttribute('hreflang', hreflang);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function toAbsolute(address: string): string {
  if (/^https?:/.test(address)) return address;
  return `${SITE_URL}${address.startsWith('/') ? '' : '/'}${address}`;
}

export function useSeo({ title, description, image, type = 'website', noindex = false, jsonLd }: SeoOptions) {
  const { lang, info, t } = useLanguage();
  const { pathname } = useLocation();
  const path = stripLang(pathname);
  const json = jsonLd ? plainText(JSON.stringify(jsonLd)) : '';

  useEffect(() => {
    const siteName = t.common.meta.siteNameShort;
    const fullTitle = plainText(title ? `${title} | ${siteName}` : `${t.common.meta.siteName}`);
    const summary = plainText(description || t.common.meta.defaultDescription);
    const shareImage = toAbsolute(image || `${BASE_PATH}/og-image.jpg`);
    const canonical = absoluteUrl(path, lang);

    document.title = fullTitle;
    upsertMeta('name', 'description', summary);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', plainText(siteName));
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', summary);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', shareImage);
    upsertMeta('property', 'og:locale', info.ogLocale);
    document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((element) => element.remove());
    for (const language of LANGUAGES) {
      if (language.code === lang) continue;
      const element = document.createElement('meta');
      element.setAttribute('property', 'og:locale:alternate');
      element.setAttribute('content', language.ogLocale);
      document.head.appendChild(element);
    }
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', summary);
    upsertMeta('name', 'twitter:image', shareImage);

    upsertLink('canonical', canonical);
    for (const language of LANGUAGES) upsertLink('alternate', absoluteUrl(path, language.code), language.htmlLang);
    upsertLink('alternate', absoluteUrl(path, DEFAULT_LANGUAGE), 'x-default');

    let script = document.head.querySelector<HTMLScriptElement>('script[data-seo="json-ld"]');
    if (json) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.seo = 'json-ld';
        document.head.appendChild(script);
      }
      script.textContent = json;
    } else if (script) {
      script.remove();
    }
  }, [description, image, info, json, lang, noindex, path, t, title, type]);
}

export function organizationJsonLd(lang: Lang, tr: <T>(value: Localized<T>) => T): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: tr(company.name),
    alternateName: tr(company.shortName),
    url: absoluteUrl('/', lang),
    logo: `${SITE_URL}${BASE_PATH}/apple-touch-icon.png`,
    email: company.email,
    telephone: company.phones[0],
    address: {
      '@type': 'PostalAddress',
      streetAddress: lang === 'ar' ? 'شارع فيصل بن فهد' : 'Faisal Bin Fahd Street',
      addressLocality: tr(company.city),
      addressCountry: 'SA',
    },
    parentOrganization: { '@type': 'Organization', name: tr(company.group.name), url: company.group.url },
  };
}
