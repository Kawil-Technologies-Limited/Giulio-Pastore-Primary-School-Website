import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const site = join(root, 'site');

export function pages(dir = site) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'assets' ? [] : pages(path);
    return entry.name.endsWith('.html') && !entry.name.startsWith('google') ? [path] : [];
  });
}

export function applyPartials(html) {
  for (const name of ['header', 'footer']) {
    const content = readFileSync(join(root, 'partials', `${name}.html`), 'utf8').trim();
    const block = new RegExp(`(<!-- ${name}:start[^>]*-->)[\\s\\S]*?(<!-- ${name}:end -->)`);
    html = html.replace(block, (_, start, end) => `${start}\n${content}\n${end}`);
  }
  return html;
}
