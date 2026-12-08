import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

// Old PatientPop addresses (/post/<slug>) -> new /blog/<slug>
const posts = JSON.parse(readFileSync(new URL('./src/data/blog-posts.json', import.meta.url), 'utf8'));
const redirects = Object.fromEntries(posts.map((p) => [`/post/${p.slug}`, `/blog/${p.slug}/`]));
redirects['/blog-archive'] = '/blog/';

// Real last-changed date for each page, from git history (blog posts use their post date).
// Needs full git history (the deploy workflow checks out with fetch-depth: 0). Without git, lastmod is left out.
const gitDates = new Map();
function gitDate(paths) {
  const key = paths.join('|');
  if (!gitDates.has(key)) {
    let d;
    try {
      d = execSync(`git log -1 --format=%cs -- ${paths.map((x) => JSON.stringify(x)).join(' ')}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || undefined;
    } catch { d = undefined; }
    gitDates.set(key, d);
  }
  return gitDates.get(key);
}
const postDates = Object.fromEntries(posts.map((p) => [p.slug, p.date]));
function lastmodFor(pathname) {
  const [a, b] = pathname.split('/').filter(Boolean);
  if (a === 'blog' && b) return postDates[b];
  if (a === 'services' && b) return gitDate(['src/data/services.ts', 'src/data/topics.ts', 'src/data/topics-more.ts', 'src/pages/services/[slug].astro']);
  if (a === 'conditions' && b) return gitDate(['src/data/conditions.ts', 'src/data/topics.ts', 'src/data/topics-more.ts', 'src/pages/conditions/[slug].astro']);
  if (a === 'providers' && b) return gitDate(['src/data/site.ts', 'src/pages/providers/[slug].astro']);
  if (!a) return gitDate(['src/pages/index.astro', 'src/components/home']);
  return gitDate([`src/pages/${a}.astro`, `src/pages/${a}/index.astro`]);
}

export default defineConfig({
  site: 'https://www.advancedfootankle.com',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        const d = lastmodFor(new URL(item.url).pathname);
        if (d) item.lastmod = new Date(`${d}T12:00:00Z`).toISOString();
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  redirects,
});
