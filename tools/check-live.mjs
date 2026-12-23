// Tests a published website:  npm run check:live
// To test a preview, add its address:  npm run check:live https://example.netlify.app
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site } from './lib.mjs';

const PUBLIC = 'https://giuliopastore.sc.ug';
const base = (process.argv[2] ?? PUBLIC).replace(/\/$/, '');
const read = (name) => readFileSync(join(site, name), 'utf8');
const problems = [];
const get = async (path) => {
  try { return await fetch(base + path, { redirect: 'manual' }); } catch (error) { return { status: error.cause?.code ?? 'no answer', headers: new Headers(), text: async () => '' }; }
};

// Every public page opens and is the version 3 page
const paths = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url.slice(PUBLIC.length));
for (const path of paths) {
  const answer = await get(path);
  if (answer.status !== 200) problems.push(`${path} answers ${answer.status}`);
  else if (!(await answer.text()).includes('<!-- header:start')) problems.push(`${path} is not a version 3 page`);
}

// Old addresses forward
const forwards = read('_redirects').split('\n').filter((line) => line.startsWith('/')).map((line) => line.trim().split(/\s+/));
for (const [from, to] of forwards) {
  const answer = await get(from);
  const target = answer.headers.get('location') ?? '';
  if (answer.status !== 301 || !target.replace(/\/$/, '').endsWith(to)) problems.push(`${from} should forward to ${to}, but answers ${answer.status} ${target}`);
}

// Security, search and app files
const home = await get('/');
for (const name of ['content-security-policy', 'strict-transport-security', 'x-content-type-options', 'x-frame-options', 'referrer-policy']) {
  if (!home.headers.has(name)) problems.push(`the header ${name} is missing`);
}
if (base === PUBLIC && /noindex/.test(home.headers.get('x-robots-tag') ?? '')) problems.push('the website is hidden from Google (docs/launch.md)');
for (const path of ['/sitemap.xml', '/robots.txt', '/manifest.json', '/service-worker.js', '/googlec0a27d5cf2c78bb3.html']) {
  const { status } = await get(path);
  if (status !== 200) problems.push(`${path} answers ${status}`);
}
const lost = await get('/this-page-does-not-exist');
if (lost.status !== 404) problems.push(`a wrong address should answer 404, but answers ${lost.status}`);

if (problems.length) {
  console.error(`${problems.length} problem(s) on ${base}:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`${base} passed: ${paths.length} pages, ${forwards.length} old addresses, security, search and app files.`);
