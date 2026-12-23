// Lists what is left before the website can open to the public:  npm run check:launch
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pages, site } from './lib.mjs';

const read = (name) => readFileSync(join(site, name), 'utf8');
const left = [];

for (const file of pages()) {
  const html = readFileSync(file, 'utf8');
  const name = relative(site, file);
  if (/data-draft/.test(html)) left.push(`${name}: the school has not approved this draft yet (docs/trust.md)`);
  for (const [, url] of html.matchAll(/<img\b[^>]*\ssrc="(https?:[^"]+)"/g)) left.push(`${name}: temporary picture ${url} (docs/image-list.md)`);
}

const rules = read('_headers').replace(/^\s*#.*$/gm, '');
if (/X-Robots-Tag:\s*noindex/i.test(rules)) left.push('_headers: Google cannot list the website yet. Delete the X-Robots-Tag line on launch day (docs/launch.md)');

const closes = Date.parse(read('job-application.html').match(/data-closes="([^"]+)"/)[1]);
if (Date.now() < closes) left.push('job-application.html: posts are still open, and the version 2 website is still receiving applications. Launch after the closing time');

for (const entry of readdirSync(join(site, 'assets/img'), { recursive: true })) {
  const size = statSync(join(site, 'assets/img', entry)).size;
  if (/\.\w+$/.test(entry) && size > 400_000) left.push(`assets/img/${entry}: ${Math.round(size / 1000)} KB is too heavy. Compress it below 400 KB`);
}

if (left.length) {
  console.log(`${left.length} thing(s) left before launch:\n- ${left.join('\n- ')}`);
  process.exit(1);
}
console.log('Ready to launch. Follow docs/launch.md.');
