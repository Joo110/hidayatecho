// Removes the hardware keys from the en, de, fr and zh translation files.
// Run from the project root: node fix-hardware.cjs
const fs = require('fs');

for (const lang of ['en', 'de', 'fr', 'zh']) {
  const file = `src/translations/${lang}/home.ts`;
  const before = fs.readFileSync(file, 'utf8');
  const after = before
    .replace(/^ {4}hardware: \{\r?\n[\s\S]*?^ {4}\},\r?\n/m, '')
    .replace(/^ {4}hardware(?:Title|Text):\s*(['"`])(?:\\[\s\S]|(?!\1)[^\\])*\1,?\r?\n/gm, '');
  fs.writeFileSync(file, after);
  console.log(file, before === after ? 'no change' : 'fixed');
}