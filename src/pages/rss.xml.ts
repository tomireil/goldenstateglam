// The journal as an RSS feed, for feed readers and anything else that follows new posts.
import { posts } from '../data/posts';
import { site } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = posts
    .map((p) => {
      const link = `${site.url}/blog/${p.slug}/`;
      return [
        '    <item>',
        `      <title>${esc(p.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <pubDate>${p.pubDate.toUTCString()}</pubDate>`,
        `      <description>${esc(p.description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  const newest = posts[0]?.updatedDate ?? new Date();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} journal</title>
    <link>${site.url}/blog/</link>
    <description>Short, practical skincare notes from ${esc(site.owner)}, licensed esthetician in Fair Oaks, California.</description>
    <language>en-us</language>
    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
