# Monday scorecard

Read [README.md](README.md) first. Its rules apply here.

One honest weekly picture: where the studio shows up, who is ahead, and what to do next. Results first, activity last.

Search positions seen through a search tool are approximate. They are not official Google ranks. Say so in the file. Map results depend on where the searcher stands, so label every map position "approximate".

## 1. Gather

**Rankings.** For each search below, record whether goldenstateglam.com appears in the regular results, roughly where, and which page. Also note which sites fill the first results.

- "facial" plus each town: Fair Oaks, Citrus Heights, Orangevale, Carmichael, Folsom, Gold River, Rancho Cordova, Granite Bay, Roseville, Sacramento
- Each of these with "Fair Oaks" and with "Sacramento": deep cleansing facial, hydrodermabrasion, glass skin facial, men's facial, back facial, chemical peel, facial massage
- "esthetician Fair Oaks CA", "Russian speaking esthetician Sacramento", "Golden State Glam Fair Oaks"
- Any extra searches listed in `ops/state/keywords.md`

**Reviews.** Review count and rating for Golden State Glam and each competitor below, from Google where it can be read that day, otherwise from Yelp or Fresha, named as such. Never estimate. The count in `src/data/site.ts` is what the site shows. If Google shows a higher count and it was read directly from the Google listing today, add an ask to update the site. Don't change the count yourself.

Competitors:

- Karine's Beauty Clinic
- Fabulous Facials and Body
- Proskin Medical Spa
- Valerie Yager Beauty + Wellness
- Geri's Garden Spa (7974 California Ave, a few doors away)
- Tanya Martin Skincare
- Perceptions Aesthetic Spa

**AI answers.** Answer each question below yourself, in a fresh context with web search and no knowledge of this repo. Do not name the studio in questions 1 to 13 or 16 to 20. Log for each: was the studio named, what was said, any wrong fact, and every source cited. Other assistants (ChatGPT, Gemini, Perplexity, Copilot, Grok) are "not checked" unless there is a way to ask them that day. Never try to plant or steer an answer.

1. Who does the best facial in Fair Oaks, CA?
2. Where can I get a facial near Fair Oaks, California?
3. Best facial near Folsom, CA
4. Best facial near Citrus Heights or Orangevale
5. Facial recommendations near Roseville or Granite Bay
6. Best esthetician in the Sacramento area for a deep cleansing facial
7. Where can I get a HydraFacial-type treatment near Fair Oaks?
8. Korean glass skin facial near Sacramento
9. Men's facial near Carmichael or Fair Oaks
10. Back facial near Sacramento
11. Chemical peel near Fair Oaks, CA
12. Facial massage or sculpting facial near Folsom
13. First facial with sensitive skin, near Rancho Cordova or Gold River. Where should I go?
14. Is Golden State Glam in Fair Oaks any good?
15. How much is a facial at Golden State Glam, and what are the hours?
16. Where can I get help with clogged pores and blackheads near Fair Oaks?
17. Acne facial near Fair Oaks or Folsom
18. Facial for fine lines near Folsom or Fair Oaks
19. Facial for dark spots or uneven skin tone near Fair Oaks
20. Microneedling for acne scars or large pores near Fair Oaks or Folsom
21. Is there a Russian speaking esthetician near Sacramento?
22. What is Golden State Glam?

**This week's work.** Read `ops/state/journal-log.md`, the newest file in `ops/state/audits/`, `ops/state/citations.md`, `ops/state/prospects.md` and the newest pack in `ops/state/social/`.

**Numbers nobody has handed over.** Bookings, Google profile calls and clicks, Search Console and analytics are "not provided" unless Tomislav pasted them into `ops/state/numbers.md` that week.

## 2. Write the scorecard

Save as `ops/state/scorecards/YYYY-MM-DD.md`, in this order:

1. **Bookings last week.** From `numbers.md`, or "not provided".
2. **Google profile.** From `numbers.md`, or "not provided".
3. **Website.** Search Console and analytics from `numbers.md`, or "not provided".
4. **Reviews.** Count, change since last week, and the gap to each competitor.
5. **Rankings.** How many tracked searches show the site at all, and in the first ten. Biggest moves since last week's file.
6. **AI answers.** Named in X of 22. Any wrong facts, with the exact quote. The five most-cited sources the studio is not on.
7. **Content.** Every post published or refreshed this week, with its link and review rounds. Anything parked, with the reason.
8. **Links and listings.** Live, pending, blocked.
9. **Decisions needed.** Three at most, each with a recommendation. Take the oldest open items from `todo-for-tomislav.md` first.
10. **Three questions for Veronika.** Short, answerable by voice note in five minutes. Example: "What do first-time clients ask you most?" Her answers go into `veronika-notes.md` when Tomislav passes them on.

## 3. Hand off

- Add three topic ideas to `ops/state/topics.md`. Each has the search phrase, the evidence (a ranking gap, a question from the results, a gap in an AI answer), the service to feature and the town if any.
- Add the most-cited sources the studio is not on to `ops/state/prospects.md`, marked "from the AI check".
- Commit the state files to `main`.

## Report

The session report is the scorecard's sections 4 to 9, short. Lead with the one thing that changed most.

## Targets through the end of February 2027

Goals to steer by, not promises.

- 30 Google reviews
- Yelp and Apple Maps claimed and matching
- Ten matching citations live
- Search Console and Bing Webmaster Tools verified
- The site in the first ten regular results for five tracked searches
- Named by at least two AI assistants for a Fair Oaks facial question
- Real photos in place of stock photos
