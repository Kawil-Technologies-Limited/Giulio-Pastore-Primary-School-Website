// Checks every page for common mistakes. Run it before you push:  npm run check
import { readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pages, applyPartials, site } from './lib.mjs';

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
  const ids = [...live.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) report(`uses id="${id}" more than once`);
  for (const [tag] of live.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(tag)) report(`photo without alt text: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) report(`photo without width and height: ${tag.slice(0, 80)}`);
  }
  for (const [, url] of live.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (url.startsWith('//')) continue;
    const target = url.endsWith('/') ? `${url}index.html` : url;
    if (!existsSync(join(site, target))) report(`broken link: ${url}`);
  }
}

// News stories and events, which the team adds by hand
const isDate = (text) => !Number.isNaN(Date.parse(`${text}T00:00:00Z`)) && new Date(`${text}T00:00:00Z`).toISOString().startsWith(text);
const read = (name) => readFileSync(join(site, name), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
let newer = '9999';
for (const [story, id] of read('school-news.html').matchAll(/<article class="story" id="([^"]*)">[\s\S]*?<\/article>/g)) {
  const report = (text) => problems.push(`school-news.html, story "${id}": ${text}`);
  const date = story.match(/<time datetime="([^"]*)"/)?.[1] ?? '';
  if (!/^[a-z0-9-]+$/.test(id)) report('the id may only have small letters, numbers and hyphens');
  if (!isDate(date)) report('the date must look like 2027-02-15');
  if (date > newer) report('is newer than the story above it. Put the newest story first');
  newer = date;
  for (const part of ['<h2>', 'class="story__short"', '<summary>', '</details>']) if (!story.includes(part)) report(`the part ${part} is missing`);
}
for (const [item, from, , to] of read('school-events.html').matchAll(/<li class="event" data-from="([^"]*)"( data-to="([^"]*)")?[\s\S]*?<\/li>/g)) {
  const report = (text) => problems.push(`school-events.html, event "${item.match(/<h3>(.*?)<\/h3>/)?.[1]}": ${text}`);
  if (!isDate(from) || (to && !isDate(to))) report('dates must look like 2027-02-15');
  else if (to && to < from) report('ends before it starts');
  if (!item.includes(`datetime="${from}"`)) report('data-from and datetime must be the same date');
}

// The sitemap lists every page that Google may show
const listed = new Set([...readFileSync(join(site, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url));
for (const file of pages()) {
  const html = readFileSync(file, 'utf8');
  const address = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const hidden = /<meta name="robots" content="noindex/.test(html);
  if (!hidden && !address) problems.push(`${relative(site, file)}: has no canonical address`);
  else if (!hidden && !listed.has(address)) problems.push(`sitemap.xml: ${address} is missing`);
  if (!hidden) listed.delete(address);
}
for (const address of listed) problems.push(`sitemap.xml: ${address} is not a public page`);

// A fee shown anywhere must match the fees page
const fees = new Set([...readFileSync(join(site, 'fees.html'), 'utf8').matchAll(/data-(?:fee|amount)="(\d+)"/g)].map(([, amount]) => Number(amount)));
for (const file of pages()) {
  const name = relative(site, file);
  if (['fees.html', 'style-guide.html'].includes(name)) continue;
  for (const [text, amount] of readFileSync(file, 'utf8').matchAll(/UGX ([\d,]+)/g)) {
    if (!fees.has(Number(amount.replaceAll(',', '')))) problems.push(`${name}: ${text} is not on the fees page`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) to fix.`);
  process.exit(1);
}
console.log(`All ${pages().length} pages passed.`);
