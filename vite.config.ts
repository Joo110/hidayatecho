import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { DEFAULT_LANGUAGE, LANGUAGES, withLanguage, type LanguageCode } from './src/i18n/languages.ts';
import { sitePaths } from './src/routes/sitemap.ts';

function seoFiles(siteUrl: string, base: string): Plugin {
  let outDir = 'dist';
  const origin = siteUrl.replace(/\/+$/, '');
  const prefix = base.replace(/\/+$/, '');
  const url = (lang: LanguageCode, path: string) => {
    const localized = withLanguage(path, lang);
    return `${origin}${prefix}${localized}`;
  };

  return {
    name: 'hidaya-seo-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const entries = sitePaths().flatMap((path) =>
        LANGUAGES.map(
          (language) => `  <url>
    <loc>${url(language.code, path)}</loc>
    <lastmod>${today}</lastmod>
${LANGUAGES.map((item) => `    <xhtml:link rel="alternate" hreflang="${item.htmlLang}" href="${url(item.code, path)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(DEFAULT_LANGUAGE, path)}"/>
  </url>`,
        ),
      );
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
      const robots = `User-agent: *
Allow: /

Sitemap: ${origin}${prefix}/sitemap.xml
`;
      mkdirSync(outDir, { recursive: true });
      writeFileSync(resolve(outDir, 'sitemap.xml'), sitemap);
      writeFileSync(resolve(outDir, 'robots.txt'), robots);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = env.VITE_SITE_URL || 'https://hidayatecho.com';
  const base = env.VITE_BASE_PATH || '/';

  return {
    base,
    plugins: [react(), tailwindcss(), seoFiles(siteUrl, base)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
      'import.meta.env.VITE_SHARE_IMAGE': JSON.stringify(`${siteUrl.replace(/\/+$/, '')}${base.replace(/\/+$/, '')}/og-image.jpg`),
    },
    build: {
      target: 'es2022',
      sourcemap: false,
      chunkSizeWarningLimit: 700,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 20 },
              { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/, priority: 10 },
            ],
          },
        },
      },
    },
    server: { port: 5173, host: true },
    preview: { port: 4173, host: true },
  };
});
