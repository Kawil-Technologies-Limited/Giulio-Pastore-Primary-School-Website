// Checks every page for common mistakes. Run it before you push:  npm run check
import { readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pages, applyPartials, site } from './lib.mjs';

// Pages planned for a later phase. Remove a name when its page is built.
const planned = new Set([
  'about-us', 'academic-program', 'admissions', 'boarding', 'circulars', 'contact-us', 'fees',
  'golden-jubilee-celebration-2024', 'job-application', 'privacy', 'safeguarding', 'school-events',
  'school-gallery', 'school-life', 'school-news', 'school-staff',
]);

const problems = [];
for (const file of pages()) {
  const html = readFileSync(file, 'utf8');
  const name = relative(site, file);
  const live = html.replace(/<!--[\s\S]*?-->/g, '');
  const report = (text) => problems.push(`${name}: ${text}`);

  if (applyPartials(html) !== html) report('header or footer is out of date. Run "npm run sync"');
  const headings = live.match(/<h1[\s>]/g)?.length ?? 0;
  if (headings !== 1) report(`has ${headings} main headings (h1). It needs exactly one`);
  if (!/<title>[^<]+<\/title>/.test(live)) report('has no title');
  if (!/<meta name="description" content="[^"]{50,170}"/.test(live)) report('needs a description of 50 to 170 characters');
  if (/\sstyle="/.test(live)) report('uses style="...". Put styles in assets/css');
  for (const [tag] of live.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(tag)) report(`photo without alt text: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) report(`photo without width and height: ${tag.slice(0, 80)}`);
  }
  for (const [, url] of live.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (url.startsWith('//')) continue;
    const target = url.endsWith('/') ? `${url}index.html` : url;
    if (planned.has(target.slice(1).replace(/\.html$/, ''))) continue;
    if (!existsSync(join(site, target))) report(`broken link: ${url}`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) to fix.`);
  process.exit(1);
}
console.log(`All ${pages().length} pages passed.`);
