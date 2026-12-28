import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));
const languages = ['zh', 'de', 'fr'];

const server = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
});

const source = new Set();

function collect(node) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach(collect);
    return;
  }
  const keys = Object.keys(node);
  if (keys.length === 2 && 'ar' in node && 'en' in node) {
    const value = node.en;
    if (typeof value === 'string') source.add(value);
    else if (Array.isArray(value)) value.forEach((item) => typeof item === 'string' && source.add(item));
    return;
  }
  Object.values(node).forEach(collect);
}

let failed = false;

try {
  const files = readdirSync(new URL('../src/data', import.meta.url)).filter((name) => name.endsWith('.ts')).sort();
  for (const file of files) {
    const module = await server.ssrLoadModule(`/src/data/${file}`);
    Object.values(module).forEach((value) => typeof value !== 'function' && collect(value));
  }

  console.log(`Content strings in src/data: ${source.size}`);

  for (const language of languages) {
    const { content } = await server.ssrLoadModule(`/src/translations/${language}/content.ts`);
    const missing = [...source].filter((text) => text.trim() && !(text in content));
    const unused = Object.keys(content).filter((text) => !source.has(text));
    console.log(`\n${language}: ${missing.length} missing, ${unused.length} no longer used`);
    missing.forEach((text) => console.log(`  missing  ${JSON.stringify(text)}`));
    unused.forEach((text) => console.log(`  unused   ${JSON.stringify(text)}`));
    if (missing.length > 0) failed = true;
  }
} finally {
  await server.close();
}

if (failed) {
  console.log('\nAdd the missing strings to src/translations/<language>/content.ts (English text as the key).');
  process.exitCode = 1;
} else {
  console.log('\nEvery content string has a translation in every language.');
}
