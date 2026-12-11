# Golden State Glam: how the site is run

This folder is the runbook for the recurring jobs that keep goldenstateglam.com growing. Each job runs as a scheduled Claude task. A run starts with no memory of earlier runs, so everything it needs is here, and everything it learns goes into `ops/state/`.

Nothing in this folder is part of the website. The site build ignores it.

## The jobs

| When (Pacific) | Job | Runbook |
| --- | --- | --- |
| Monday morning | Site audit | [audit.md](audit.md) |
| Monday late morning | Scorecard | [scorecard.md](scorecard.md) |
| Tuesday | New journal post | [journal.md](journal.md) |
| Wednesday | Listings and links | [listings-links.md](listings-links.md) |
| Thursday morning | Journal refresh | [journal.md](journal.md) |
| Thursday afternoon | Social pack | [social.md](social.md) |

## What these jobs don't cover

The earlier team also did these. They need a signed-in account or a data connection that the scheduled jobs don't have, so they are not part of this folder yet:

- Editing the Google Business Profile and Bing Places, review replies, and Google posts
- The daily read-only check of the Google, Bing, Apple Maps and Yelp listings
- The daily Google Analytics and Search Console report
- Rebooking, win-back and referral messages for GlossGenius
- Page upgrades to service and town pages. These go through Tomislav as suggestions.

## Who is who

- **Veronika Reil** owns the studio and is the licensed esthetician. Some clients and reviews call her Nicole or Nikol. Same person.
- **Tomislav Reil** owns the website and this repo. He is the only person a job reports to.
- The business name is **Golden State Glam**. The legal entity is Glam Glow Beauty, LLC. Never use the legal name as the business name.

## Source of truth

Read https://goldenstateglam.com/llms.txt at the start of every run. Prices, lengths, deposits, hours, policies, drive times and the list of services come from there, as read that day. If the live file and this repo's build disagree, the repo is newer and the site has not been deployed yet. Say so in the report.

## Rules for every job

1. Never invent a fact, price, result, review, award or credential. If it is not in llms.txt or this folder, don't publish it.
2. No medical claims. Facials are cosmetic skincare. Don't say a service treats, cures, heals or fixes anything. Don't promise results.
3. Never call any service a HydraFacial. The studio offers hydrodermabrasion with a Zemits machine. "The same kind of water-based treatment" is fine.
4. Menu prices only. Never a promo price.
5. Real Google reviews only, quoted exactly. Never write a review, never offer anything for one, never ask for a Yelp review.
6. No client names, faces or skin details.
7. No em dashes or en dashes. Short sentences. Plain, warm words. First person as Veronika where she is speaking.
8. Real photos only. No stock photos or AI images in anything new.
9. One studio, in Fair Oaks. Use only the drive times on https://goldenstateglam.com/areas/.
10. Never spend money, start a trial, create an account, claim a listing or accept terms.
11. Never send an email or message, and never post, comment, like or follow anywhere. Drafts only. Tomislav or Veronika sends.
12. If something could not be checked, write "not checked". Never fill a gap with a guess.
13. If unsure, don't do it. Put it in the report as a question.

## Ask Tomislav first

Stop and put it in `ops/state/todo-for-tomislav.md` before any of these:

- A change to the name, address, phone, website or regular hours
- Special or holiday hours
- An offer, discount or price that is not in llms.txt
- A new service
- A photo that shows a client
- Anything that costs money
- Any visible design change to the site. He sees a mockup first.
- Taking a published page or post down

## What a job may change in this repo

| Change | How |
| --- | --- |
| A journal post, new or refreshed | Only as a `content/<slug>` branch, after an independent review passes. See [journal.md](journal.md). |
| Files under `ops/state/` | Commit straight to `main`. |
| Mechanical site fixes found by the audit | Commit straight to `main`, only the kinds listed in [audit.md](audit.md). |
| Anything else on the site | Not changed. Written up as a suggestion in `ops/state/suggestions/`. |

Every commit uses the author `Claude <noreply@anthropic.com>` and a plain message that says what changed.

## How the site goes live

A push to `main` runs `.github/workflows/deploy.yml`, which builds the site and uploads it to Cloudflare Pages. A published journal post starts the same deploy. Pushes that only touch `ops/` don't deploy.

## Reporting

- Each run ends with a short report in the session: what was done, what was found, what is needed from Tomislav.
- Asks for Tomislav go in `ops/state/todo-for-tomislav.md`. The Monday scorecard carries at most three of them.
- Something urgent (the site is down, a wrong price is live, a post must come down) is said at the top of the report.

## State files

| File | What it holds |
| --- | --- |
| `state/journal-log.md` | Every post published, refreshed or parked, with dates and review rounds |
| `state/topics.md` | Topic ideas from the scorecard, and which ones were used |
| `state/veronika-notes.md` | Veronika's answers to the weekly questions. First-hand details come only from here. |
| `state/scorecards/` | One file per Monday |
| `state/audits/` | One file per Monday |
| `state/citations.md` | Where the studio is listed, and what is wrong |
| `state/prospects.md` | Link prospects and the drafted emails |
| `state/social/` | One pack per week |
| `state/suggestions/` | Suggested page changes waiting on Tomislav |
| `state/todo-for-tomislav.md` | Open asks, oldest first |
