# Wednesday: listings and links

Read [README.md](README.md) first. Its rules apply here.

The goal is more trusted sites that show the studio's exact name, address and phone and link to https://goldenstateglam.com. Search engines and AI assistants both read these.

This job prepares. It never creates an account, claims a listing, accepts terms, sends an email or posts anywhere. Tomislav or Veronika does those.

## The details every listing must show

- Name: Golden State Glam
- Address: 7996 California Ave, Suite A, Fair Oaks, CA 95628
- Phone: (916) 304-3810
- Website: https://goldenstateglam.com
- Booking: https://goldenstateglam.glossgenius.com
- Hours: Monday, Wednesday, Friday and Saturday, 10 AM to 6 PM
- Category: facial spa or skin care clinic. Not medical spa.
- Languages: English, Russian, Ukrainian
- Payment: cash, credit cards

The Google Business Profile is the master listing. Check these against llms.txt on every run. If they differ, llms.txt wins and the difference goes at the top of the report.

## Every week

1. **Citation table.** Keep `ops/state/citations.md` current. One row per site: site, address of the listing if found, status (missing, unclaimed, claimed, wrong details), what is wrong, and who can fix it. On the first run, search each of these. After that, recheck the rows that are not "claimed and matching", plus three matching ones as a spot check.
   - Google Business Profile, Yelp, Apple Maps, Bing Places, Facebook, Nextdoor
   - The GlossGenius booking page
   - The Instagram and TikTok bios. The bio link should be https://goldenstateglam.com.
   - MapQuest, Foursquare, Yellow Pages, Better Business Bureau, Alignable, Fresha
   - Fair Oaks Chamber of Commerce
2. **Ready-to-paste text.** For each listing that needs a claim or a fix, write the exact text for every field, and one clear to-do with the link, in `ops/state/todo-for-tomislav.md`.
3. **Mentions without a link.** Search for pages that name Golden State Glam in Fair Oaks and don't link to the site. Draft a short, polite note for each in `ops/state/prospects.md`.

## First Wednesday of the month

Five link prospects, added to `ops/state/prospects.md`. Each has the site, why it fits, proof it is real and local, and a short email drafted for Tomislav to send. Good places to look:

- Local "best facial" and "best esthetician" lists for Fair Oaks, Folsom, Roseville and Sacramento that already show for the tracked searches
- Sources marked "from the AI check" in `prospects.md`
- Fair Oaks community sites, local news and event pages, the Fair Oaks Village gift card program
- Russian and Ukrainian community outlets in the Sacramento area
- Brands Veronika uses that have a "find a professional" page
- Neighboring businesses that are not competitors

## Never

- Pay for a link, a listing or a mention. Never trade links. Never suggest a directory that charges without saying it charges.
- Pose as a client, anywhere.
- Reply in forums, comment sections or community groups. A thread where people ask for facial recommendations near Fair Oaks goes on a watch list in `prospects.md`, for Tomislav's awareness only.

## Report

Changes to the citation table since last week, new prospects with their drafts, and what is needed from Tomislav. Commit the state files to `main`.

Target: ten matching citations live by the end of January 2027. Two new links or mentions from real local sites each month after that.
