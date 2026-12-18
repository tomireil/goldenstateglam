// Journal posts live as Markdown files in src/content/blog/. Add a file there to publish a new post.
// Frontmatter: title, description, pubDate (YYYY-MM-DD), updatedDate (optional),
// image (optional: a key from src/data/images.ts, used as the preview image when the post is shared),
// service (optional: the slug of the service to feature in the post's booking card. Without it, the
// card shows the service the post links to most, or the New Client Signature Facial if it links to none),
// seoTitle (optional: a shorter title for search results, when the headline is over about 60 characters),
// town (optional: the slug of a town page. The post and that town page then link to each other).
// Every post must pass the rules in postRules.ts, or the build stops.
import { services, type ImageKey } from "./facials";
import { checkPost } from "./postRules";

// Services a post's booking card may feature: everything on the menu.
const bookable = new Set(services.map((s) => s.slug));
const FALLBACK = "new-client-signature";

/** The service a post talks about most: most links wins, first mentioned breaks a tie. */
function mostLinked(text: string): string | undefined {
  const counts = new Map<string, number>();
  for (const m of text.matchAll(/\/services\/([a-z0-9-]+)\//g)) {
    if (bookable.has(m[1])) counts.set(m[1], (counts.get(m[1]) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
}

const modules = import.meta.glob("../content/blog/*.md", {
  eager: true,
}) as Record<string, any>;
const raw = import.meta.glob("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export interface Post {
  slug: string;
  title: string;
  /** A shorter title for search results and browser tabs, when the headline is too long for them. */
  seoTitle?: string;
  description: string;
  pubDate: Date;
  updatedDate: Date;
  image?: ImageKey;
  /** Slugs of the service pages this post links to. */
  links: string[];
  /** Slug of the service shown in the post's booking card. */
  service: string;
  /** The service: line in the post's front matter, only when the post has one. */
  frontMatterService?: string;
  /** Slug of the town page this post was written for, if any. */
  town?: string;
  /** The post's section headings, for the "In this post" list. */
  headings: { slug: string; text: string }[];
  /** Rounded reading time in minutes. */
  minutes: number;
  /** Number of words in the post. */
  words: number;
  Content: any;
}

// Check every post before anything is built. One broken rule stops the build, so it can't reach the live site.
const slugOf = (file: string) => file.split("/").pop()!.replace(/\.md$/, "");
const allSlugs = new Set(Object.keys(modules).map(slugOf));
const problems = Object.entries(modules).flatMap(([file, mod]) =>
  checkPost(slugOf(file), mod.frontmatter ?? {}, raw[file] ?? "", allSlugs).map(
    (p) => `  ${slugOf(file)}.md: ${p}`,
  ),
);
const titles = Object.values(modules).map((mod) => mod.frontmatter?.title);
titles.forEach((title, i) => {
  if (titles.indexOf(title) !== i) {
    problems.push(`  two posts share the title "${title}"`);
  }
});
if (problems.length) {
  throw new Error(`Journal post check failed:\n${problems.join("\n")}`);
}

export const posts: Post[] = Object.entries(modules)
  .map(([file, mod]) => ({
    slug: slugOf(file),
    title: mod.frontmatter.title,
    seoTitle: mod.frontmatter.seoTitle,
    description: mod.frontmatter.description,
    pubDate: new Date(mod.frontmatter.pubDate),
    updatedDate: new Date(
      mod.frontmatter.updatedDate ?? mod.frontmatter.pubDate,
    ),
    image: mod.frontmatter.image,
    town: mod.frontmatter.town,
    links: [
      ...new Set(
        [...(raw[file] ?? "").matchAll(/\/services\/([a-z0-9-]+)\//g)].map(
          (m) => m[1],
        ),
      ),
    ],
    service: bookable.has(mod.frontmatter.service)
      ? mod.frontmatter.service
      : (mostLinked(raw[file] ?? "") ?? FALLBACK),
    frontMatterService: bookable.has(mod.frontmatter.service)
      ? mod.frontmatter.service
      : undefined,
    headings: (mod.getHeadings?.() ?? [])
      .filter((h: any) => h.depth === 2)
      .map((h: any) => ({ slug: h.slug, text: h.text })),
    minutes: Math.max(
      1,
      Math.round(
        (raw[file] ?? "").replace(/^---[\s\S]*?---/, "").split(/\s+/).length /
          220,
      ),
    ),
    words: (raw[file] ?? "")
      .replace(/^---[\s\S]*?---/, "")
      .split(/\s+/)
      .filter(Boolean).length,
    Content: mod.Content,
  }))
  .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
