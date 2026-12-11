# Monday site audit

Read [README.md](README.md) first. Its rules apply here.

The audit checks the live site and the repo, fixes what is purely mechanical, and writes the rest up.

## Checks

**Live site**

1. These return 200: `/`, `/services/`, `/about/`, `/faq/`, `/contact/`, `/blog/`, `/areas/`, `/reviews/`, `/gift-cards/`, `/privacy/`, `/ru/`, `/uk/`, `/llms.txt`, `/robots.txt`, `/sitemap-index.xml`, `/.well-known/poppy.json`. A made-up address returns 404.
2. Every address in the sitemap returns 200.
3. `robots.txt` allows everything and lists the sitemap.
4. `/llms.txt` returns 200 when requested as GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and bingbot.
5. llms.txt matches the live pages: prices, lengths and hours on three service pages picked at random, plus the menu.
6. The review count on the homepage matches `src/data/site.ts`.
7. Every Book link on the service pages points at that service's booking address in `src/data/booking.ts`.
8. Live matches `main`: pick the newest commit that changed a page and confirm the change is live. If not, the site is waiting on a deploy. Say so at the top.

**Repo**

9. `npm ci && npm run build` passes.
10. Every page has one title, one description, one h1 and a canonical address. No two pages share a title or a description.
11. No internal link points at a page that does not exist.
12. Titles are 60 characters or fewer. Descriptions are 110 to 160.

**Last week's posts**

13. Reread every post in `ops/state/journal-log.md` from the last seven days against the checklist in [journal.md](journal.md). Report any miss with the exact quote. A miss goes back through the journal loop on the next journal run.

**Page speed**

14. Google's public PageSpeed test, phone setting, for the homepage, the menu and one service page. If the test can't be reached, write "not checked".

## Don't flag these. They are deliberate.

- Service page headings don't include "Fair Oaks". The page titles do.
- The About page heading is "Veronika Reil, licensed esthetician".
- Breadcrumbs are hidden on the pages. The breadcrumb data is still there.
- Booking links carry `rel="nofollow"`.
- Most photos are stock photos marked "reference photo", until Veronika's real photos arrive.
- Microneedling is $320 on the site while the booking site says "from $220". Tomislav knows and left it.

## What the audit may fix by itself

Commit straight to `main`, one commit per kind of fix, and only these:

- A broken internal link, pointed at the right existing page
- A plain spelling mistake
- A title or description that is too long or too short, reworded without changing its meaning
- A sitemap date that was not updated when a page changed
- A build failure caused by one of the above

Run `npm run build` before every push. If the build fails, don't push.

## What the audit never changes

Prices, services, hours, policies, reviews, the review count, photos, layout, design, wording that carries a fact, anything in `src/data/facials.ts` or `src/data/booking.ts`. Those go in `ops/state/suggestions/` or the to-do file.

## Report

Write `ops/state/audits/YYYY-MM-DD.md`: what passed, what failed, what was fixed with the commit, and what needs Tomislav. Commit it to `main`. Keep the session report to the failures and the fixes.
