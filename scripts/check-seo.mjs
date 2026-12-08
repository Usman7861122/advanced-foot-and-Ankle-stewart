// Fails the build if a page title is over 60 characters or a meta description is not 110 to 160 characters.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
function* walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (f.endsWith('.html')) yield p;
  }
}
const problems = [];
const titles = new Map();
for (const file of walk('dist')) {
  const html = readFileSync(file, 'utf8');
  if (/<meta http-equiv="refresh"/i.test(html)) continue; // redirect pages
  const page = file.replace(/^dist/, '').replace(/index\.html$/, '');
  const t = html.match(/<title>([^<]*)<\/title>/);
  const d = html.match(/<meta name="description" content="([^"]*)"/);
  const title = t ? decode(t[1]) : '';
  const desc = d ? decode(d[1]) : '';
  if (!title) problems.push(`${page}: no title`);
  else if (title.length > 60) problems.push(`${page}: title is ${title.length} characters (max 60)`);
  if (!desc) problems.push(`${page}: no meta description`);
  else if (desc.length < 110 || desc.length > 160) problems.push(`${page}: description is ${desc.length} characters (110 to 160)`);
  if (title) titles.set(title, [...(titles.get(title) ?? []), page]);
}
for (const [title, pages] of titles) if (pages.length > 1) problems.push(`same title on ${pages.join(', ')}: ${title}`);
if (problems.length) {
  console.error(`SEO check failed (${problems.length}):\n` + problems.join('\n'));
  process.exit(1);
}
console.log('SEO check passed: titles and descriptions are in range.');
