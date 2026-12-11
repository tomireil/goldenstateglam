# Journal: new post on Tuesday, refresh on Thursday

Read [README.md](README.md) first. Its rules apply here.

Tomislav does not read posts before they go live. The independent review is the check, so it is never skipped and never done by the writer.

## 1. Get ready

1. Clone the repo. Run `npm ci`.
2. Read https://goldenstateglam.com/llms.txt as it is today.
3. Read `ops/state/journal-log.md`, `ops/state/topics.md` and `ops/state/veronika-notes.md`.
4. List the posts in `src/content/blog/` with their titles.

## 2. Pick the work

**Tuesday: one new post.**

- Take the best unused topic from `topics.md`. If there is none, pick a "facial plus town" or "concern plus town" question that no post answers, for a service that is on the menu.
- One town post per town until all ten have one. Check the `town:` front matter of existing posts to see which are done.
- If an existing post already answers the question, don't write a second one. Refresh that post instead.

**Thursday: one refresh.**

- Pick the post that is most out of date or thinnest against today's llms.txt. Fix facts first, then add what a reader would still be missing.
- Set `updatedDate` to today and note what changed in the log.
- If nothing needs a refresh, write one suggestion file in `ops/state/suggestions/` for a service page, a town page or an FAQ answer instead. Suggestions are not published.

## 3. Write

- 400 to 700 words is the target. Plain Markdown.
- First person as Veronika. Short sentences. No em dashes.
- Under each `##` heading, the first one or two sentences answer the question. Details follow.
- Every price, length, deposit, hour, policy and drive time is copied from llms.txt as read today.
- One first-hand detail, and only from `veronika-notes.md`. If the notes have nothing that fits, the post has no first-hand detail. Never invent a client, a story or a quote.
- First-time clients are pointed to the New Client Signature Facial. Medical questions are pointed to a dermatologist.
- Set `service:` on purpose. Set `town:` for a town post.
- Set `image:` to a photo key from `src/data/images.ts` that fits the topic. Don't reuse an image that any of the last six posts used.
- The Korean Glass Skin corrections are on hold until Tomislav confirms them. Don't refresh that post or page before then.
- Titles vary. Not every title needs "Fair Oaks".
- A claim taken from outside the studio links to a reputable source that says exactly that.

Front matter may hold only: `title` (20 to 80 characters), `description` (80 to 200 characters), `pubDate` (today in Pacific time, never in the future), `updatedDate`, `image`, `service`, `town`.

## 4. Build

Run `npm run build`. It stops with a clear message if the post breaks a hard rule. Fix and rebuild until it passes. A post that does not build is not sent to review.

## 5. Independent review

Start a separate reviewer that has not seen the writing. Give it only:

- the path to the post file,
- the checklist below,
- the instruction to read llms.txt and the list of existing posts for itself.

Do not give it the writer's notes or reasoning. The reviewer does not rewrite. It returns **PASS**, or **FAIL** with a numbered list: the exact quote, what is wrong, and what would fix it.

### The checklist. One miss is a FAIL.

1. **Facts.** Every price, length, deposit, hour, policy and drive time matches llms.txt as read today. Checked one by one.
2. **No medical claims.** Nothing says a service treats, cures, heals or fixes a condition. No promised results.
3. **No HydraFacial claim.** Hydrodermabrasion with a Zemits machine. Never called a HydraFacial.
4. **Nothing new.** No offer, discount or service that is not in llms.txt.
5. **First-hand detail.** Any detail about what Veronika sees, asks or tells clients is in `ops/state/veronika-notes.md`. No invented client, story or quote.
6. **No client details.** No names, faces or skin details of a real person.
7. **Outside sources.** Each outside claim links to a reputable source. Open the link and confirm it says what the post says.
8. **Voice.** First person as Veronika. Plain words. No em dashes. No filler. Reads like a person wrote it.
9. **Answer first.** Under each heading, the first one or two sentences answer the question.
10. **Not a repeat.** No existing post answers the same question. The title is clearly different from every other title.
11. **Booking card and town.** `service` fits the topic. A town post has `town`.
12. **Useful.** A person choosing a facial would learn something real. Thin or padded posts fail.
13. **Ask-first list.** Nothing in the post needs Tomislav's approval.

### The loop

- On FAIL, fix every item, rebuild, and send the whole post to a **new** reviewer. The review starts again from item 1.
- Three rounds at most. If the third review fails, the post is parked: move the file to `ops/state/parked/`, log the reason, and do not publish.

## 6. Publish, only on PASS

1. Commit only the post file on a branch named `content/<post file name without .md>`, cut from the latest `main`.
2. Push that branch. That is all. The repo checks the branch, builds the site and puts the post on `main` by itself, then deletes the branch.
3. Wait up to 15 minutes. Check the run at `https://api.github.com/repos/tomireil/goldenstateglam/actions/runs?branch=content/<slug>`.
4. If the run failed, read why, fix the cause in the post, and push again. Do not look for another way in. Never push a post straight to `main`.

## 7. Confirm and log

1. After the deploy finishes, open the post's URL. It loads, the booking card shows the right facial, the post is on `/blog/`, and a town post is linked from its town page.
2. If the post is on `main` but not live after 30 minutes, say so at the top of the report. Don't try to deploy another way.
3. Add a line to `ops/state/journal-log.md`: date, new or refresh, title, URL, review rounds, and for a refresh what changed. Mark the topic used in `topics.md`.
4. Commit the state files to `main`.

## If a published post turns out to be wrong

Fix it the same day through the same loop. A post cannot be taken down this way. If one must come down, put it at the top of the report and in the to-do file.
