// After the build: add width and height to every local <img> that has none,
// using the real size of the file. This reserves space so the page does not jump while images load.
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

function* walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (f.endsWith('.html')) yield p;
  }
}
const sizes = new Map();
async function sizeOf(src) {
  if (!sizes.has(src)) {
    const file = join('dist', src);
    if (!existsSync(file) || src.endsWith('.svg')) sizes.set(src, null);
    else {
      const m = await sharp(file).metadata();
      sizes.set(src, m.width && m.height ? { w: m.width, h: m.height } : null);
    }
  }
  return sizes.get(src);
}

let fixed = 0, skipped = 0;
for (const file of walk('dist')) {
  let html = readFileSync(file, 'utf8');
  const tags = [...html.matchAll(/<img\b[^>]*>/g)];
  let out = '', last = 0;
  for (const m of tags) {
    const tag = m[0];
    out += html.slice(last, m.index);
    last = m.index + tag.length;
    const src = tag.match(/\ssrc="(\/[^"]+)"/)?.[1];
    if (!src || /\swidth=/.test(tag) || /\sheight=/.test(tag)) { out += tag; if (src) skipped++; continue; }
    const s = await sizeOf(src);
    if (!s) { out += tag; continue; }
    out += tag.replace('<img', `<img width="${s.w}" height="${s.h}"`);
    fixed++;
  }
  out += html.slice(last);
  if (out !== html) writeFileSync(file, out);
}
console.log(`Image sizes: added width and height to ${fixed} images (${skipped} already had them).`);
