// Hard rules every journal post must pass.
// The site build stops if a post breaks one, so a post that breaks a rule can never go live.
// These are the rules a machine can check. Tone, accuracy and judgment are the reviewer's job.
import { packageDeposit, packages, services } from "./facials";
import { images } from "./images";
import { areas } from "./areas";

const ALLOWED_KEYS = [
  "title",
  "description",
  "pubDate",
  "updatedDate",
  "image",
  "service",
  "town",
];

// Pages a post may link to, besides service, town and journal pages.
const STATIC_ROUTES = new Set([
  "/",
  "/services/",
  "/about/",
  "/faq/",
  "/contact/",
  "/blog/",
  "/which-facial/",
  "/hydrodermabrasion/",
  "/areas/",
]);

const bookable = new Set(
  services.filter((s) => s.category !== "advanced").map((s) => s.slug),
);
const advanced = new Set(
  services.filter((s) => s.category === "advanced").map((s) => s.slug),
);
const towns = new Set(areas.map((a) => a.slug));

// Every regular price and deposit on the menu. Promo prices are left out on purpose.
const DOLLARS = /\$\d{1,3}(?:,\d{3})*/g;
const menuPrices = new Set(
  JSON.stringify([services, packages, packageDeposit]).match(DOLLARS) ?? [],
);

export function checkPost(
  slug: string,
  frontmatter: Record<string, any>,
  raw: string,
  allSlugs: Set<string>,
): string[] {
  const problems: string[] = [];
  const body = raw.replace(/^---[\s\S]*?---/, "");
  const title = String(frontmatter.title ?? "");
  const description = String(frontmatter.description ?? "");
  const text = `${title}\n${description}\n${body}`;

  // ---- file name and front matter
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 70) {
    problems.push(
      "file name must be lowercase words joined by hyphens, 70 characters at most",
    );
  }
  for (const key of Object.keys(frontmatter)) {
    if (!ALLOWED_KEYS.includes(key)) {
      problems.push(
        `front matter key "${key}" is not allowed. Use only: ${ALLOWED_KEYS.join(", ")}`,
      );
    }
  }
  if (title.length < 20 || title.length > 80) {
    problems.push(`title must be 20 to 80 characters (it is ${title.length})`);
  }
  if (description.length < 80 || description.length > 200) {
    problems.push(
      `description must be 80 to 200 characters (it is ${description.length})`,
    );
  }
  const pub = new Date(frontmatter.pubDate);
  if (!frontmatter.pubDate || isNaN(pub.getTime())) {
    problems.push("pubDate is missing or is not a date like 2026-12-01");
  } else if (pub.getTime() > Date.now() + 2 * 86400000) {
    problems.push("pubDate is in the future");
  }
  if (frontmatter.updatedDate) {
    const upd = new Date(frontmatter.updatedDate);
    if (isNaN(upd.getTime())) problems.push("updatedDate is not a date");
    else if (upd.getTime() < pub.getTime()) {
      problems.push("updatedDate is earlier than pubDate");
    }
  }
  if (frontmatter.image && !(frontmatter.image in images)) {
    problems.push(
      `image "${frontmatter.image}" is not a photo the site has. Leave image out to use the featured facial's photo`,
    );
  }
  if (frontmatter.service && !bookable.has(frontmatter.service)) {
    problems.push(
      `service "${frontmatter.service}" is not a bookable service. Use a service slug from the menu`,
    );
  }
  if (frontmatter.town && !towns.has(frontmatter.town)) {
    problems.push(
      `town "${frontmatter.town}" is not a town page. Use one of: ${[...towns].join(", ")}`,
    );
  }

  // ---- house rules
  if (/[—–]/.test(text)) {
    problems.push("contains an em dash or en dash. Rewrite the sentence");
  }
  if (/microneedl|exosome/i.test(text)) {
    problems.push(
      "mentions microneedling or exosome therapy. Those are on hold",
    );
  }
  for (const amount of new Set(body.match(DOLLARS) ?? [])) {
    if (!menuPrices.has(amount)) {
      problems.push(
        `${amount} is not a regular price or deposit on the menu. Copy prices from llms.txt`,
      );
    }
  }

  // ---- shape
  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 200 || words > 1500) {
    problems.push(`body must be 200 to 1,500 words (it is ${words})`);
  }
  if ((body.match(/^## /gm) ?? []).length < 2) {
    problems.push("needs at least two section headings that start with ##");
  }

  // ---- nothing but plain Markdown
  if (/<\/?(?!https?:)[a-zA-Z][^>]*>/.test(body)) {
    problems.push("contains HTML. Use plain Markdown only");
  }
  if (/!\[/.test(body)) {
    problems.push(
      "contains an image. Posts take their photo from the image field",
    );
  }

  // ---- links
  for (const m of body.matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = m[1];
    if (href.startsWith("https://")) continue;
    if (!href.startsWith("/")) {
      problems.push(
        `link "${href}" must start with / for a page on this site, or https:// for another site`,
      );
      continue;
    }
    const path = href.split(/[#?]/)[0];
    const service = path.match(/^\/services\/([a-z0-9-]+)\/$/)?.[1];
    const town = path.match(/^\/areas\/([a-z0-9-]+)\/$/)?.[1];
    const post = path.match(/^\/blog\/([a-z0-9-]+)\/$/)?.[1];
    if (service && advanced.has(service)) {
      problems.push(`link "${href}" points to a service that is on hold`);
    } else if (
      !(
        STATIC_ROUTES.has(path) ||
        (service && bookable.has(service)) ||
        (town && towns.has(town)) ||
        (post && allSlugs.has(post))
      )
    ) {
      problems.push(
        `link "${href}" does not match a page on the site. Check the address and the closing slash`,
      );
    }
  }

  return problems;
}
