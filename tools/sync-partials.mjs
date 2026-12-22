// Copies the shared header and footer from /partials into every page.
// Run it after editing a file in /partials:  npm run sync
import { readFileSync, writeFileSync } from 'node:fs';
import { pages, applyPartials } from './lib.mjs';

let changed = 0;
for (const file of pages()) {
  const before = readFileSync(file, 'utf8');
  const after = applyPartials(before);
  if (after !== before) {
    writeFileSync(file, after);
    console.log('updated', file);
    changed++;
  }
}
console.log(changed ? `${changed} page(s) updated.` : 'Every page already has the latest header and footer.');
