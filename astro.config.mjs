import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

// Real "last changed" dates for the sitemap, so search engines can tell what is new.
// Journal posts use their own dates. The menu pages use the date the menu was last matched to GlossGenius.
// Other pages get no date, which is better than a wrong one.
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const lastmod = {};
for (const file of readdirSync(new URL('./src/content/blog/', import.meta.url))) {
  const front = read(`./src/content/blog/${file}`).split('\n---')[0];
  const date = (front.match(/^updatedDate:\s*(\S+)/m) ?? front.match(/^pubDate:\s*(\S+)/m))?.[1];
  if (date) lastmod[`/blog/${file.replace(/\.md$/, '')}/`] = date;
}
const newestPost = Object.values(lastmod).sort().pop();
if (newestPost) lastmod['/blog/'] = newestPost;
// Pages edited by hand. Update the date when you change one.
Object.assign(lastmod, {
  '/about/': '2026-12-21',
  '/contact/': '2026-12-20',
  '/faq/': '2026-12-20',
  '/gift-cards/': '2026-12-20',
  '/reviews/': '2026-12-20',
  '/hydrodermabrasion/': '2026-12-20',
  '/which-facial/': '2026-12-20',
  '/privacy/': '2026-12-08',
  '/areas/': '2026-12-20',
  '/areas/fair-oaks/': '2026-12-21',
  '/areas/orangevale/': '2026-12-20',
  '/areas/citrus-heights/': '2026-12-20',
  '/areas/carmichael/': '2026-12-20',
  '/areas/gold-river/': '2026-12-20',
  '/areas/rancho-cordova/': '2026-12-20',
  '/areas/sacramento/': '2026-12-20',
  '/areas/folsom/': '2026-12-20',
  '/areas/granite-bay/': '2026-12-20',
  '/areas/roseville/': '2026-12-20',
  '/ru/': '2026-11-28',
  '/uk/': '2026-11-28',
});
const menuSynced = read('./src/data/facials.ts').match(/Last synced with GlossGenius: (\d{4}-\d{2}-\d{2})/)?.[1];
// Home and menu pages: dates kept by hand in src/data/lastmod.json, from each page's own content history.
const pageDates = JSON.parse(read('./src/data/lastmod.json'));
// Stop the build if a date is not a real YYYY-MM-DD day, so a typo can't silently drop the sitemap.
for (const [path, value] of Object.entries(pageDates)) {
  if (path === '_comment') continue;
  const parsed = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00Z`) : null;
  if (!parsed || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Error(`src/data/lastmod.json: ${path} has an invalid date ${JSON.stringify(value)}. Use YYYY-MM-DD.`);
  }
}

// Static site, deployed to Cloudflare Pages. Build output: dist/
// The booking site is a separate website that Google also indexes. This site is the one that should rank,
// so every link from here to the booking site is marked nofollow once the pages are built.
// It's done in one place, here, so a new Book button can't be missed.
const bookingLinksNofollow = {
  name: 'booking-links-nofollow',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const walk = (folder) =>
        readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
          const full = path.join(folder, entry.name);
          return entry.isDirectory() ? walk(full) : full.endsWith('.html') ? [full] : [];
        });
      for (const file of walk(fileURLToPath(dir))) {
        const html = readFileSync(file, 'utf8');
        const out = html.replace(
          /<a\b([^>]*\bhref="https:\/\/goldenstateglam\.glossgenius\.com[^"]*"[^>]*)>/g,
          (tag, attrs) => (/\brel=/.test(attrs) ? tag : `<a${attrs} rel="nofollow">`),
        );
        if (out !== html) writeFileSync(file, out);
      }
    },
  },
};

export default defineConfig({
  site: 'https://goldenstateglam.com',
  trailingSlash: 'always',
  integrations: [
    bookingLinksNofollow,
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const date = lastmod[path] ?? pageDates[path] ?? (path === '/' || path.startsWith('/services/') ? menuSynced : undefined);
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
    }),
  ],
});
