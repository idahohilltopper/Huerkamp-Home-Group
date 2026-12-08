# Huerkamp Home Group — New Website Plan

_Status: Step 3 — home page approved 2026-09-26; Buy, Sell, Invest, Ramsey ELP, Contact, 30 community pages and Lake Homes built 2026-09-27, awaiting review._

**Publishing (Jason, Dec 8, 2026):** "Publish as long as you check everything for accuracy and are good with fair housing, and I want everything published." Finished work no longer waits for his "publish": verify every fact and figure against its source, run the fair housing review (docs/fair-housing-review.md) and the CLAUDE.md push steps (preflight, after-deploy), then publish and tell him what went live. Still ask first for anything that removes, hides or redirects existing pages, or changes his own wording, reviews, team details or the consent wording.

## Decisions so far

| Topic | Decision |
|---|---|
| Existing sites | Keep huerkamphomegroup.com, huerkamphomes.com and findmyminnesotahouse.com live for now. The new site is built on a preview address and replaces nothing until approved. |
| CRM | Follow Up Boss. Every form, home inquiry and saved search is sent to FUB with its source. |
| Home search (IDX) | Replace the current search with a new one built on the NorthstarMLS data feed. |
| Budget | Up to $500/month, aiming well below that to protect profitability. |
| Look and feel | Since 2026-10-22: modeled on markzproperties.com (Mark Z, Detroit) with Huerkamp Home Group branding. Earlier versions followed nevadarealestategroup.com; community pages keep that section structure. |

## Business facts (confirm before launch)

- Use 2002 as the founding year (the year Jason and Brooke joined forces; Jason started in 2001). Confirmed by Jason, 2026-09-26; Keller Williams Preferred Realty
- 14300 Nicollet Ct, Ste 208, Burnsville, MN 55306 · (612) 502-7653 (612-502-SOLD; main number on the site since 2026-11-05, per Jason. The Google Business Profile still listed (612) 843-9620 at that time.) **Jason, 2026-11-24:** (612) 843-9620 is the Google call-tracking number and stays as the profile's primary phone on purpose; 502-7653 is the real number, added to the profile as an additional phone. Don't flag the profile/website phone difference as a mismatch.
- Serves Minneapolis, St. Paul, the 13-county Twin Cities metro and Western Wisconsin
- Dave Ramsey Endorsed Local Provider (15+ years)
- Agent count, closings, sales volume and review count: **need current numbers**

## Pages

1. **Home** — skyline hero, home search bar, trust stats, reviews, featured communities, buy/sell/invest paths
2. **Search Homes** — map and list search of all NorthstarMLS listings
3. **Listing pages** — one page per home, with photos, details, a map and an inquiry form
4. **Communities** — one page per city or suburb, with live listings and local info
5. **Buy** / **Sell** (with a home value request) / **Invest**
6. **Dave Ramsey ELP**
7. **Team** and individual **agent profiles**
8. **Reviews**
9. **Careers** (agent recruiting)
10. **Contact**

## Tech stack

| Piece | Choice | Why |
|---|---|---|
| Site framework | Astro | Fast pages that Google indexes well |
| Hosting | Netlify or Vercel | Free to about $20/month, with automatic preview links |
| Listings | NorthstarMLS feed via MLS Grid | Listing pages live on our own domain, which helps SEO |
| Lead routing | Follow Up Boss Events API | Leads arrive in FUB tagged by source |
| Images | Your own photography, or licensed stock photos | Avoids copyright problems |

## Estimated monthly cost

| Item | Estimate |
|---|---|
| Hosting | $0–20 |
| MLS data feed (NorthstarMLS/MLS Grid fees — to confirm) | TBD |
| Maps (Mapbox/Google, free tiers) | $0–50 |
| Domain | ~$2 |
| **Target total** | **Under $250, well below the $500 cap** |

## Build order

1. Plan (this document)
2. Design: homepage look and feel, colors, fonts, skyline hero
3. Core pages: home, buy, sell, invest, ELP, contact
4. Lead forms connected to Follow Up Boss
5. Team and agent profiles, reviews
6. Community pages
7. IDX: NorthstarMLS feed, search and listing pages
8. SEO, speed, accessibility and legal checks (MLS display rules, KW branding, Fair Housing)
9. Preview review, then decide which domain the new site launches on

## Progress notes (hand-off)

**Step 2 approved.** Jason's answers:
- Skyline photo: source a free-license stock photo (Unsplash candidates: `HkIS3OvACYM` aerial daytime, `yLUM5exvsMA` night, `xEvtxQrmh-s` fog). Confirm the free Unsplash License (not Unsplash+) before using.
- Team: pull the full roster (names, titles, photos, bios) from huerkamphomegroup.com/team-page.
- Reviews: use real, verbatim reviews from Google and Zillow (Huerkamp Home Group). Never paraphrase or invent reviews. The one allowed edit: a misspelled team name is corrected in square brackets, e.g. "[Huerkamp]" (Jason, Nov 12, 2026), so the change shows.

**Team found so far via search (incomplete, since the team is 26–38 people):**

| Name | Phone | Email |
|---|---|---|
| Jason Huerkamp (founder) | (612) 324-2357 | jason@hhgus.com |
| Brooke Huerkamp | (612) 509-4409 | |
| Kim Lindgren | (651) 661-3028 | kim@hhgus.com |
| Zac Bidelman | (612) 712-9936 | zac@hhgus.com |
| Jason Oliver | (612) 416-0493 | joliver@hhgus.com |
| Michele Meredith | (612) 662-1095 | michele@hhgus.com |
| Bryce Pap | (651) 615-3345 | bryce@hhgus.com |
| Hannah Hunter | (651) 661-1739 | hhunter@hhgus.com |
| Brian Todd | (651) 369-8082 | brian@hhgus.com |
| Lisa Price | (651) 386-3147 | |
| Freddy Juarez | | |

**Review counts found (verify):** Google 775+ (their site) vs. 560+ (another listing); Zillow 320+; Birdeye 1,141 at 5.0 stars.

**Next: Step 3.** Study nevadarealestategroup.com's look and feel, then build the home page (skyline hero, search bar, stats, reviews, team) and share a preview link.

## Step 3 progress (2026-09-26)

**Built:** Astro home page (`src/pages/index.astro`), styled after nevadarealestategroup.com (espresso `#2B221A`, cream `#F7F4EE`, gold `#D4B27C`; Cormorant Garamond / Fraunces headings, Barlow body, Mulish buttons). Preview: `npm run build`, then `node scripts/make-preview.mjs <dir>`.

**Team (`src/data/team.json`):** all 39 people from /team-page, with name, title, phone, email and license number copied from each profile. 26 bios are verbatim; the other 13 profiles have no bio. Headshots are saved in `public/team/`.

**Reviews (`src/data/reviews.json`):**
- Google: 5.0 stars, 841 reviews (Maps listing, 2026-09-26). Collected 78 verbatim; 55 have full text. The rest were cut off by Google's "More" link and are flagged `textComplete: false`, so they never display.
- Zillow: 54 verbatim 5-star reviews, taken from huerkamphomegroup.com/testimonials, which imports them from Zillow with each review's URL. zillow.com blocks automated access, so these haven't been re-checked on Zillow directly. The site template adds "…" to every review; that was removed and flagged.
- The home page shows 4 Google and 2 Zillow reviews: complete text, 5 stars, short enough to fit a card.

**Hero photo:** "Downtown Minneapolis skyline across the Mississippi River" (August 2026) by Guywelch2000, CC BY 4.0, from Wikimedia Commons. It replaced the 2009 "Minneapolis Moonlight Skyline" in October 2026 because it is much sharper. In October 2026 the power lines crossing the skyline were removed (at Jason's request) with `scripts/remove-power-lines.py`; the unaltered original is in `photos/`. It is credited in the footer (noting the edit, as CC BY requires), with details in `public/hero/CREDITS.md`. `scripts/make-hero.py` makes the site sizes. Unsplash and Pexels block automated access, so their photos can only be used if someone sends the photo link.

**Confirmed by Jason (2026-09-26):** founding year 2002; main phone (612) 843-9620, the Google listing number (2026-09-27; replaces 612-502-SOLD on the new site); hero photo approved; roster of 39 (32 agents, 7 staff) confirmed accurate; Ramsey ELP 15+ years confirmed.


## Step 3 core pages (2026-09-27)

- Shared layout `src/layouts/Base.astro` (header, footer, form handling) and business details in `src/data/site.ts`.
- Pages: `/buy`, `/sell`, `/invest`, `/ramsey`, `/contact`. Text sources are listed in `docs/content-sources.md`.
- Every form shows "Online forms are still being connected" plus the phone and email until step 4 connects Follow Up Boss.

**Questions for Jason:**
- Ken Rife's "Learn More" link on the current site goes to mutualmortgage.com/loan-officer/jhuerkamp/. Which link should the new site use?
- Office hours for the Contact page (blank on the current site).
- Ramsey may have rules for how Endorsed Local Providers describe the program; please have the Ramsey page checked against them.
- Review the new text on Invest and Ramsey ELP.

## Communities and Lake Homes (2026-09-27)

Jason asked for the top 30 Twin Cities communities and a Lake Homes page that work like nevadarealestategroup.com, with the same mapping. Decisions: the proposed 30 (his 12 current community pages plus the 18 largest remaining metro cities), MapTiler maps, Netlify previews.

**How Nevada does it (studied 2026-09-27):** MapLibre GL maps with MapTiler imagery. The communities hub has a hover-to-highlight map plus a full directory. Each community page has a location map beside an "at a glance" panel (MLS market numbers and local facts), followed by about 25 data sections. We rebuilt the same features with our own code and text.

**Built:**
- `/communities`: hover map of all 30 (click opens the city), directory by area with a name filter, and a Lake Homes band.
- `/communities/<city>` × 30: map zoomed to the city (others clickable), at-a-glance panel, distance tiles, new-listing alert form, "by the numbers", nearby communities, verbatim reviews that name the city, and a contact form.
- `/lake-homes`: map of 8 lakes (Minnetonka, White Bear, Waconia, Forest, Prior, Crystal, Marion, Orchard), a card per lake (acres, county, shoreline cities linked to community pages), and a lake-listing form.
- Data (public domain, rebuildable): `scripts/build-communities.py`, `scripts/build-lakes.sh`. Census 2024 boundaries, water areas and population estimates.

**Waiting on:**
- MapTiler key: the Flex plan (about $30/month; the free plan is non-commercial only). Until then maps use free OpenFreeMap imagery. Set `PUBLIC_MAPTILER_KEY` in Netlify.
- Netlify: connect the GitHub repo (`netlify.toml` is ready). Maps don't show in the claude.ai preview, which blocks outside map imagery.
- MLS feed (step 7) for median price, active listings, price per square foot, days on market and live listings.
- The rest of Nevada's sections (schools, crime, builders, ZIP-code market tables) need data providers; decide which to pay for.
- The DNR LakeFinder site is blocked from this build environment, so lake depth and official DNR acreage are linked, not shown.

## Community pages rebuilt to match Nevada's city pages (2026-09-27)

Nevada's Henderson page has 30 sections. Ours now follows the same order:

| Nevada section | Ours | Data |
|---|---|---|
| Hero with byline and update date | Yes | — |
| Key takeaways | Yes | Census |
| Homes for sale, price ranges, browse by type | Layout built, waiting on MLS | MLS (step 7) |
| New-listing alerts | Yes (form) | — |
| Living in: answer, map, at a glance, drive tiles | Yes | Census, OSRM |
| Who lives here (vs county and state) | Yes | ACS 2020–2024 |
| How fast is it growing | Yes (chart) | Census estimates 2020–2024 |
| Schools, crime | Yes | TIGER school districts; MDE and FBI links |
| Market by ZIP code | Yes (MLS columns pending) | Census ZCTA, ACS |
| Outdoor amenities | Lakes only | TIGER water |
| Getting around | Yes | ACS, OSRM |
| Economy | Yes (where residents work) | ACS C24050, B23025 |
| Compare with nearby cities | Yes (3 nearest by drive) | Census, OSRM |
| Monthly cost | Yes (calculator; visitor enters rate, tax, insurance) | ACS median value as starting price |
| Who should buy, verify before moving | Yes | Minnesota disclosure and point-of-sale items |
| Open houses | Call-to-action until MLS | MLS |
| Closing time, FAQ, people also ask | Combined FAQ with schema.org markup | Census and general guidance |
| Client reviews | Yes, when a review names the city | Verbatim Google and Zillow |
| Why us, talk to an expert, nearby communities | Yes | Team data, OSRM |

**Not built, and why:** submarket comparison, top builders, weekend guide, and neighborhoods A–Z need MLS data or local knowledge we don't have verified. Parks and trail totals were left out because the Census landmark files are too incomplete (for example, no parks listed for Burnsville).

**For Jason to review:** the FAQ answer on closing time (30–45 days financed) and the "verify before moving" list.

Data build: `scripts/build-community-details.py` (ACS 2024 5-year, TIGER 2024, 2020 ZCTA relationship file, OSRM). Chart color validated with the dataviz palette checker: #a36c16 light, #bd8730 dark.

## All metro cities plus southern Minnesota (2026-09-27)

Jason asked for every city in the seven-county metro plus Owatonna, Dundas, Le Sueur, Faribault and Northfield.

- **149 community pages**: every incorporated city (not townships) with any part in Anoka, Carver, Dakota, Hennepin, Ramsey, Scott or Washington County (145, including Northfield), plus Owatonna, Dundas, Faribault and Le Sueur. The list comes straight from Census data in `scripts/build-communities.py`, so none are hand-picked.
- **Areas**: Minneapolis & Saint Paul; North, East, South and West Metro by compass direction from a point between the downtowns; Southern Minnesota for Northfield, Dundas, Faribault, Owatonna and Le Sueur.
- **Drive times**: `scripts/fetch-drive-times.py` (light-traffic times to the four landmarks, and to each city's six closest cities).
- **Census reporting caps** shown as "+" (e.g. Minnetonka Beach median home value $2,000,000+), with no percentage comparison. Cities under 2,500 people carry a note that survey figures have wide margins of error.
- Credit River and Empire became cities after 2020, so the 2020 ZIP relationship file doesn't cover them; their ZIP section is hidden.
- The map outlines load from one shared file so the 149 pages stay light.

Rebuild order: `build-communities.py` → `fetch-drive-times.py` → `build-community-details.py` → `npm run build`.

## Rebrand after markzproperties.com (2026-10-22)

Jason asked to model the site on markzproperties.com, replace that team's branding with Huerkamp Home Group's, and push hard on SEO, speed, IDX, blog and YouTube.

**Findings:** Mark Z's site and Huerkamp Home Group's current site both run on **Ylopo**. HHG already has Ylopo home search at search.huerkamphomegroup.com. IDX decision pending (Ylopo vs. our own MLS Grid search); meanwhile every "Search homes" button reads `site.searchUrl` in `src/data/site.ts`, set to the Ylopo search.

**Done (step 1 of the new plan):**
- Brand: HHG logo from the current site (`public/brand/`: logo, header mark, light-on-dark versions, favicon). Colors from the logo: crimson #D11241, charcoal #4C4D4F, on cream #F9F6F1 / sand #F2EBE3 with near-black bands. Cormorant Garamond (matches the logo serif) and Figtree. Light theme only, like Mark Z.
- Header: dark utility bar (Ramsey ELP, brokerage, phone), cream header with logo, drop-down menus, red "Free Home Valuation" button, **phone menu**. Large footer with link columns and legal lines.
- Home page in Mark Z's order: hero with Jason & Brooke, "the record" stat cards (each with a source), home search, seven-county map, seller programs, marketing, reviews, team preview, Ramsey, FAQ, contact. RealEstateAgent + FAQ structured data, canonical and Open Graph tags on every page.
- New `/team` page with all 39 people, titles and bios.

**Still needed from Jason:** hero-quality photos (Jason/Brooke, office, team), real homes-sold and sales-volume figures and any rankings (with sources), which seller programs HHG offers (cash offer confirmed on the current site; guaranteed sale?), YouTube channel link, IDX decision.

**Next steps:** IDX hookup, technical SEO (sitemap, robots, structured data everywhere, 301 redirect map from the current site), speed work, blog (with migration of current posts), YouTube section.

## SEO and speed (2026-10-22)

**Speed** (Lighthouse, phone settings, local build): home 55 → 98, Burnsville 79 → 98, Team 88 → 99; layout shift 0 on all three. Accessibility, best practices and SEO all 100.
- Skyline photo served as WebP at 640–2560 px wide, so a phone downloads ~25 KB instead of 400 KB (`src/components/Skyline.astro`).
- Team headshots served as 320/500 px WebP (`src/components/TeamPhoto.astro`; originals kept as fallback).
- Map library (~1 MB plus its stylesheet) now loads only when a map scrolls near the screen (`src/scripts/area-map.ts`).
- Fonts self-hosted from npm (@fontsource) instead of Google Fonts; the four used at the top of pages are preloaded so headings don't jump.
- Page CSS is now a cached file instead of copied into all 159 pages (pages dropped from ~210 KB to ~100 KB).
- Long-term caching headers for built files and photos (`public/_headers` for Netlify, `headers` in `vercel.json`).

**SEO**
- **Same addresses as the current site**: pages build as `team.html` and are served at `/team` (no trailing slash), matching Squarespace, so existing rankings carry over. Canonical tags use that form.
- `sitemap-index.xml` (all 159 pages) and `robots.txt` (everyone, including AI assistants, may read the site).
- **301 redirects** for every old page that changed address, e.g. `/testimonials` → `/reviews`, `/team-page` → `/team`, `/communities/burnsville-real-estate` → `/communities/burnsville`. The list lives in `redirects.json`; after editing it run `node scripts/write-redirects.mjs` to update `public/_redirects` (Netlify) and `vercel.json`.
- Structured data on every page: business (RealEstateAgent with address, phone, logo, Google listing, Facebook) and WebSite; breadcrumb trail on every inner page; FAQ on home and community pages; team members on /team. No review-star markup: Google ignores (and can penalize) star ratings a business publishes about itself.
- New `/reviews` page: all 109 complete reviews (55 Google, 54 Zillow), verbatim.
- Branded share image (`public/brand/og-default.jpg`, 1200×630) for Facebook, texts and LinkedIn.

**Before launch (DNS switch):**
- **Blog**: the current site has 382 posts at `/blog/YYYY/MM/DD/slug`. They must be migrated at the same addresses before launch or they'll 404. This is the next step.
- Submit `https://www.huerkamphomegroup.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
- Update the website link on the Google Business Profile if it changes.

## Blog (2026-10-22)

All 361 Squarespace posts imported at their exact old addresses with 2,339 images (WebP, 80 MB in `public/blog/`). New blog: list with categories and page numbers, post pages with author box, call-to-action and related posts, RSS feed, BlogPosting/VideoObject structured data, fast YouTube players, newest posts on the home page, "Blog" in the menu. Every one of the 406 addresses in the old sitemap now resolves (page or 301). Lighthouse (phone): blog list 97, posts 97–100. How to add posts: `docs/blog-guide.md`.

## IDX decision: Ylopo (2026-10-24)

Jason chose to keep the team's **Ylopo** home search (search.huerkamphomegroup.com) as the IDX for now. A custom search on our own NorthstarMLS feed can replace it later; every link is built in one file, `src/data/ylopo.ts`.

- **Deep links** (format read from the search site's own URLs): `s[locations][i][city]` + `[state]=MN`, or `s[locations][i][postalCode]`; filters `s[minPrice]`, `s[maxPrice]`, `s[beds]` (minimum), `s[propertyTypes][0]` = house | townhouse | condo; sorted newest first.
- **City names** in `src/data/ylopo-cities.json`, checked against Ylopo's autocomplete: "St." towns are "Saint …" in the MLS (West Saint Paul, etc.). Deephaven, Tonka Bay, Woodland, Lexington, Landfall, Birchwood Village, Coates and Miesville have no listings under their own name (homes use a neighbor's mailing city), so they link to their ZIP codes with a note. Empire, Minnetonka Beach and Credit River get a "tell us and we'll set up a search" note instead.
- **Community pages**: "See all homes for sale" button, price-range cards, home type and bedroom shortcuts, at-a-glance link, and a "Homes for sale" link per ZIP. The MLS placeholders (list price, days on market) were removed; Ylopo doesn't provide those figures to embed.
- **Lake Homes**: each lake links to a search across its shoreline cities.
- **Buy page search box**: a typed city name or ZIP goes straight to those listings; anything else opens the search home page.
- The old Squarespace site also linked "Get Cash Offer", "Sell Your Home" and "Home Valuation" to Fello landing pages (huerkamphomegroup.hifello.com). Ask Jason whether the new site's seller forms should feed Fello or Follow Up Boss.
- Link check (2026-10-24): all 146 city/ZIP links open the right search. Ten very small cities (Dellwood, Hilltop, Lake Saint Croix Beach, Lakeland Shores, Lilydale, Medicine Lake, New Trier, Pine Springs, Spring Lake Park, Saint Marys Point) had 0 homes for sale that day; their links are still correct and let visitors save the search for alerts.

## Forms → Follow Up Boss (2026-10-24)

All nine website forms post to `/api/lead` (`netlify/functions/lead.mjs`), which sends a Follow Up Boss **event** (`POST /v1/events`, the endpoint FUB recommends for website leads, so lead routing and action plans run). The key is the Netlify secret `FUB_API_KEY` (Production, Deploy Previews, Branch deploys).
- Form types, FUB event types and tags are in one table at the top of `src/lib/lead.mjs`. Every lead is tagged "Website"; seller forms (and any form where the visitor picks "Sell…") are **Seller Inquiry** events tagged "Seller lead" for Fello to pick up; community forms add the city name; Ramsey, lake, investor and lender (Ken Rife) forms add their own tag.
- Test leads (first name "Test" or an @example.com email) are tagged "TEST – website".
- Spam: hidden honeypot field and a minimum time on page; bots get a silent "OK".
- Jason's decision: website forms go to Follow Up Boss; Fello receives sellers through its existing Follow Up Boss integration. Confirm which tag/stage Fello imports and add it to the seller forms if it isn't "Seller lead".
- Netlify only. (Vercel would need its own function; we're not using Vercel.)

## Closer to Mark Z, Ferrari red, live listings (2026-10-24)

- **Ferrari red** (Rosso Corsa #D40000) everywhere, including the logo files; #FF5A4F for small red text on dark sections (5.5:1).
- **Live MLS listings** with Ylopo's official results widget (`src/components/YlopoListings.astro`), the same one Mark Z uses: the team's own listings ("Homes we're proud to represent", sideways scroll) and "Homes for sale in our markets" on the home page, and the newest 12 listings on each community page. The widget script loads only when listings scroll near view, so speed scores held (home 96, Burnsville 98, Team 99). Listings swipe sideways on phones.
- **Red facts strip** under the hero (scrolls slowly; stops for people who turn off motion).
- Home page order now follows Mark Z: hero → red strip → the record → featured listings → map → homes for sale → seller programs → marketing → reviews → team → Ramsey → FAQ → blog → contact.
- **/llms.txt**: plain-text guide for AI assistants, built from the site's data.
- The widget checks the site's address; it works on www.huerkamphomegroup.com. If it shows "Loading listings…" on the Netlify preview address, that's Ylopo limiting it to the real domain.

## YouTube: Living in Minneapolis (2026-10-24)

Channel: **Living in Minneapolis Minnesota**, https://www.youtube.com/@livinginminneapolis (channel ID UCQrRaA9zK3E-NhBLgXVSGhg), 155 videos + 147 Shorts at import. Data: `src/data/youtube.json`.
- **/videos**: library by topic (market updates, suburbs & neighborhoods, home tours, living in Minnesota) plus Shorts that play on the page.
- **/videos/<slug>**: a watch page for each long video that has a description (60 at import). The video is the main content, with the cleaned description (the contact and subscribe text repeated on every video is removed), chapters, and VideoObject structured data with chapters as "key moments" (Clip), the cities it covers, upload date, length and views.
- **Community pages**: "Watch: <city> on video" when a video names the city (39 of 149 at import). Names that are also common words (Ramsey, Grant, Independence…) must appear as "<name>, MN".
- **Home page**: latest 3 videos and 10 Shorts. Menu: Videos (with Blog under it). YouTube added to the business's `sameAs` and to /llms.txt.
- **Import**: `scripts/build-youtube.py` built the set (channel lists from yt-dlp; descriptions for 297 of 302 videos from vidIQ). **144 watch pages.** vidIQ's tool rejects 5 videos (a date-format bug on its side): -eypwoixOBQ, qWZbTfdJu8k, qMx9zng5gK8, gtP3DUawegc, vQ3IvV_1oOI; they show in the library and play from YouTube. Videos titled with "(delete)" are skipped. Long videos whose description is only contact/subscribe text have no watch page.
- **Video notes (2026-10-27)**: 143 of 144 watch pages now show written notes under the player: "Key takeaways," "Questions this video answers" (also published as FAQPage structured data alongside the VideoObject) and "Read more" links to the matching market, community, comparison, commute, lake and downsizing pages. Notes live in `src/data/video-notes/batch-*.json` (one entry per video: `id`, `takeaways`, `faq`, `places`, `links`) and were written from each video's transcript (vidIQ). Rules followed: figures only as stated in the video, labeled with their date ("at the time," "as stated in the video"); no school rankings, demographics or "best for families"; competitor agents not named. `places` adds cities to the page's "cities in this video." Check with `node scripts/check-video-notes.mjs` after a build (valid video IDs, no duplicates, real community slugs, every link exists in `dist/`). Missing: XiJNAy6gg-U (lakefront buying guide) has no captions on YouTube; vidIQ's paid "watch" tool could summarize it. New videos: fetch the transcript, add an entry to a new batch file, run the check.
- **Weekly**: `python3 scripts/update-youtube.py` reads the channel's public feed (newest 15 uploads, with full descriptions), adds new videos and watch pages, and refreshes view counts. The daily website refresh routine (below) runs it every morning and publishes the update.
- **Tracking numbers (Jason, 2026-10-24)**: YouTube uses (952) 900-3025 and team@hhgus.com on purpose, to track YouTube leads. The website strips them from video descriptions so website leads keep the website's number. Google Business Profile, directories and the website stay on (612) 843-9620.

## Retiring the Luxury Presence site (huerkamphomes.com, ends December)

- **Which site is which:** huerkamphomes.com is the Luxury Presence site. www.huerkamphomegroup.com was the Ylopo-made Squarespace site, which this site replaces, and search.huerkamphomegroup.com is Ylopo home search (it stays).
- **Why it matters:** every Living in Minneapolis video description links to huerkamphomes.com/youtube-form or /webinarsignup. Those links would break in December.
- **The fix:** keep the huerkamphomes.com domain, then add it (and www.huerkamphomes.com) to this Netlify site as a domain alias. `public/_redirects` already sends every old address to its new page with a permanent (301) redirect:
  - /youtube-form and the webinar pages go to /youtube-form. That page is not shown in Google. Its leads land in Follow Up Boss with the source "YouTube - Living in Minneapolis" and the tag "YouTube", and it shows the YouTube tracking phone (952) 900-3025 and team@hhgus.com.
  - The 27 neighborhood pages go to their community guides.
  - All 387 old blog posts go to the same post here, matched by address or by title.
  - Agent pages go to /team, and listing pages go to Ylopo search.
  - Anything else goes to the home page.
- **Blog posts copied over (October 2026):** 46 posts existed only on Luxury Presence. They were copied with their text as written and the same address (/blog/<slug>), along with their 75 images. Most are local stories, now in the new "Neighborhoods" category. The other 51 Luxury Presence-only addresses were posts already on this blog under a different address, so they redirect to those posts. To re-run the copy: `scripts/import-luxury-presence-blog.py`.
- **Domain:** the team controls huerkamphomes.com. When the new site launches, add huerkamphomes.com and www.huerkamphomes.com in Netlify under Domain management, then point the domain's DNS at Netlify. Do both before Luxury Presence shuts off in December.
- **To rebuild the rules:** `python3 scripts/build-lp-redirects.py <saved LP sitemaps>` and then `node scripts/write-redirects.mjs`.
- **Call/text consent (TCPA):** every form has an unchecked, optional call/text consent box (wording in `src/lib/consent.mjs`) linking to `/sms-terms` and `/privacy`. Checking it adds the "Call/text consent" tag in Follow Up Boss and saves a consent record; see `docs/tcpa-compliance.md`.

## Keeping the whole site current (automatic routines)

Google and AI search favor sites that keep adding real, useful, accurate information. Faking freshness, like changing dates or shuffling words without adding anything, is treated as spam. So every scheduled run either makes a real change or does nothing.

| Routine | When (Central time) | What it does | Publishes? |
|---|---|---|---|
| Daily website refresh | Every day, 6:38 am | Adds new YouTube videos and Shorts, plus their watch pages. Tags new blog posts to their towns. Checks links, the sitemap and llms.txt. Does nothing if nothing changed. | Yes, straight to the live branch |
| Weekly local story (for approval) and SEO upgrade | Wednesdays, 7:53 am | Writes one new local story about a core town, with every fact linked to a public source and fact-checked. Also makes one small SEO/AI improvement for the whole site. Both go on a review branch (claude/story-DATE), and Jason gets the full text and sources in a notification. | Only after Jason replies "publish" in that routine's conversation |
| Monthly backlinks and citations | 15th of the month, 7:32 am | Checks that every listing (Google, Bing, Apple, Zillow, Realtor.com, KW, Ramsey, chambers and more) shows the same name, address and phone and links to this site. Finds new links and mentions, lists 5-10 real link opportunities, and drafts outreach emails for Jason to send. White-hat only: never buys links or posts on his behalf. | No. The report goes on a backlinks branch. |
| Daily security check | Every day, 2:47 am | Checks packages for known vulnerabilities, scans for leaked keys, reviews the last day's code changes and the server functions, checks security headers, and once launched the live site's HTTPS, certificate and domain expiry. Small safe fixes are validated and pushed; bigger ones wait on a claude/security-DATE branch. Quiet one-line report when nothing is found. | Small fixes yes; bigger ones only after Jason approves |
| Monthly SEO checkup | 1st of the month, 7:39 am | Full check of speed, links, schema, listings and data freshness. Writes a report in docs/checkups/. | No. Fixes wait on a checkup branch for approval. |

- Each page's "Updated" date and its sitemap date come from real changes only (src/lib/lastmod.mjs).
- The routines need this repository attached in claude.ai, under Routines, then each routine's settings.

## Market reports (/market) and agent pages (/team/<name>)

**Market reports**
- **Source:** Minneapolis Area REALTORS® "Local Market Update", one report per city per month (https://maar.stats.10kresearch.com/reports/lmu). The data is from NorthstarMLS and the reports are produced by ShowingTime Plus. New months come out around the 7th to 10th.
- **Script:** `scripts/update-market.py` keeps only the numbers, in `src/data/market.json`.
  - It covers the 16-county region and 143 community guides. Owatonna, Le Sueur, Dundas and Landfall have no report.
  - Credit River and Empire are listed as "Township".
  - The first run backfilled 12 months, which gives 24 months of monthly history.
- **Pages:**
  - /market: the region plus a table of every city.
  - /market/<city>: the 12-month and single-month tables, a comparison with the region, charts, a plain-English summary built only from the numbers, quick answers, and Dataset and FAQ schema.
  - Each community guide shows a "home prices and sales" box linking to its report.
  - llms.txt lists every city's median price, change and homes sold.
- **Rules:**
  - Every page names the source, the month and the "current as of" date, and links to the original report.
  - The 12-month numbers lead, because single months swing when few homes sell. A warning appears under 10 sales.
- **Updates:** the daily website refresh runs the script every morning. It does nothing until a new month is published, then updates every city that day.

**Agent pages**
- Every team member has a page at /team/<name>, the same address their profile had on the old site.
- Each page shows their bio, title, license and contact details word for word from their profile. It also shows complete, word-for-word reviews that name them (`src/data/agents.ts` matches full names, or first names no one else on the team shares) and the community guides for towns named in their bio.
- The contact form tags the lead "Agent page" and "Asked for <name>" in Follow Up Boss.
- Pages with no bio and no reviews stay out of Google until a bio is added to `src/data/team.json`.

## Minneapolis and Saint Paul neighborhood pages (/communities/minneapolis/<name>, /communities/saint-paul/<name>)

- **What's covered:** 84 Minneapolis neighborhoods (the city's official map, leaving out 3 industrial areas) and Saint Paul's 17 planning districts. Saint Paul's market reports and district councils use the districts. Both city guides have a "Neighborhoods" section with a map and a list. /market has a table for each city.
- **Market:** each neighborhood has its own Minneapolis Area REALTORS® Local Market Update, with the same numbers, rules and source as the city reports. `scripts/update-market.py` includes neighborhoods, keyed like `minneapolis/linden-hills`, and the daily refresh updates them with the cities.
- **Census:** US Census ACS 2020–2024 estimates for the block groups mostly inside each neighborhood. Counts are added up, and medians are estimated from ranges. The pages say these are approximate. Built by `scripts/build-neighborhoods.py`; its header explains the inputs.
  - The Minneapolis neighborhoods add up to 421,790 residents against the city's ACS total of 427,246.
- **Homes for sale:** 77 neighborhoods match a Ylopo neighborhood exactly, so they get the listings widget and a neighborhood search. The other 24 link to Ylopo's map, zoomed to the neighborhood. Run `scripts/match-ylopo-neighborhoods.py` to redo the matching.
- **Videos and stories:** a neighborhood shows a video or post only when it names the neighborhood. Names that are also ordinary words (Field, Page, Central, Downtown…) must appear with the city's name.

## Lake homes (/lake-homes and /lake-homes/<lake>), rebuilt October 2026

- **Which lakes:** every named Minnesota DNR lake of 10 acres or more touching one of our community guides: 442 lakes in 108 communities.
  - Outlines, acreage, shoreline miles and DNR lake numbers come from the DNR's lake map (DNR Hydrography), so the figures match the DNR. A lake the DNR splits into bays (Lake Minnetonka, 14,206 acres) is one lake; Upper and Lower Prior Lake are two, as the DNR counts them.
  - Everyday names ("Lake Minnetonka", "Bde Maka Ska") come from the Census water map where they match the DNR name.
  - Rivers, creeks and ponds are left out.
  - Rebuild: `python3 scripts/fetch-dnr-lakes.py <dnr.geojson>`, then `scripts/build-lake-list.py <dnr.geojson> <tiger folder>`, then `scripts/build-lake-shores.py`. The script headers explain the inputs.
- **Lakefront homes:** Ylopo's MLS "Lakefront" filter (`s[amenities][0]=sa_has_waterfront_lake`).
  - **Each lake's search:** a map around the lake (400 m margin) with its main shoreline city named, because Ylopo's map stalls on phones without a city. It works on phones and desktop.
  - **"Every lakefront home":** a list search across all 101 lake communities, because a map that large stalls on phones. About 235 homes when tested.
  - **Listings widget:** it accepts the lakefront filter, but not a map area, so it shows lakefront homes in the lake's shoreline communities.
- **Pages:**
  - The hub has the lakefront search, newest lakefront listings, a map of all 442 lakes, the 22 lakes of 500+ acres, and a searchable directory grouped by area.
  - Each lake page has its map, lakefront search and listings, shoreline communities with their median sale price, nearby lakes, quick answers, LakeBodyOfWater schema and a lead form tagged with the lake.
  - Lakes under 50 acres have pages but stay out of Google.
- Community guides list every lake touching the city and link to its page.

## MLS listings from Repliers (preview, October 2026)

Ylopo stays the main home search, ads and follow-up. Repliers (NorthstarMLS data) adds listings shown on our own pages.

- **Key:** `REPLIERS_API_KEY` in Netlify (secret, set for Production, Deploy Previews and Branch deploys). Never in the repo or chat.
- **`/api/listings`** (netlify/functions/listings.mjs, trimming in src/lib/repliers.mjs), cached 15 minutes:
  - `?lake=<slug>`: active homes for sale inside the lake's shoreline zone (Repliers is asked for a plain rectangle around the zone, since a detailed outline returned too few homes, and the function keeps the map points inside the zone itself) (200 m out from the water, src/data/geo/lake-shores.json from scripts/build-lake-shores.py), kept only when the MLS marks them lakefront.
  - `?mls=<number>`: one listing.
  - `&debug=1&key=<report passcode>`: counts per shoreline zone, the MLS's total, photos, and the MLS's water fields (to check the lakefront filter).
- **Go-live switch:** listings are served to the site only when `MLS_PUBLIC=yes` is set in Netlify. Set it only after the NorthstarMLS IDX license is approved; until then the lake sections stay hidden.
- **Lake pages:** a "Homes for sale on <lake>" section above the Ylopo widget. It stays hidden if the feed isn't working; add `?mls-debug` to the page address to see why ("not-authorized" usually means the NorthstarMLS license isn't approved yet).
- **Listing page:** /homes/listing?mls=<number> (noindex for now) with photos, facts, listing brokerage and a "Listing page form" lead to Follow Up Boss.
- **Display rules:** the notice in src/data/mls.ts and "Listing courtesy of <brokerage>" on every card and listing. Confirm the exact wording and any required logo with the broker's NorthstarMLS IDX license.
- **Next:** listing pages at their own addresses (/homes/<address>) that search engines can read, and listings inside each Minneapolis and Saint Paul neighborhood boundary.

## Area guides (/guides and /guides/<guide>), October 2026

- **What they are:** lists that answer the questions buyers ask Google and AI assistants, each ranking our community guides (and, for market lists, Minneapolis and Saint Paul neighborhoods) by one sourced measure:
  - homes under $400K, highest-priced markets, fastest-selling, rising prices, most homes to choose from (Minneapolis Area REALTORS® / NorthstarMLS market reports)
  - closest to downtown Minneapolis and to downtown Saint Paul (OpenStreetMap drive times, Census commute)
  - most lakes (Minnesota DNR lakes)
  - newest homes (Census median year built)
- **Fair housing:** places are ranked only by facts about the homes, the market and the location, never by who lives there (no "best for families", "safest", schools rankings or demographics). Keep it that way when adding guides.
- **Small samples:** market lists need 30+ sales in 12 months for a city and 20+ for a neighborhood (rising prices: 50+ and cities only).
- **Updates:** built from the same data files as the rest of the site (src/data/guides.ts), so they change when the monthly market data or the community data changes. Each page has ItemList and FAQPage schema, a "Area guide form" lead to Follow Up Boss, and is listed in llms.txt.

## Results report (/report), October 2026

A private page (noindex, not linked, left out of the sitemap) showing what the site and channels do for the business:
- **Leads and Google search (live):** loaded from `/api/report` (netlify/functions/report.mjs, logic in src/lib/report.mjs) after the passcode. Only counts leave the server.
  - Leads: Follow Up Boss people whose source is the website or the YouTube form (last 7/30/90 days, per week, by form tag). Uses the existing `FUB_API_KEY`.
  - Google: Search Console clicks, impressions, top searches and pages (28 days vs the 28 before, 16 weeks). Needs a Google service account added to the Search Console property.
  - Netlify settings: `REPORT_KEY` (the passcode), `GSC_CLIENT_EMAIL`, `GSC_PRIVATE_KEY`, optional `GSC_SITE` (default `sc-domain:huerkamphomegroup.com`).
- **Weekly data** in src/data/report.json, appended by the "Weekly results report" routine:
  - `visibility`: the same 10 buyer/seller searches each week; does our site come up, are we named elsewhere, who ranks first. Never edit past entries.
  - `social`: follower/view/post counts per platform (YouTube from vidIQ; other platforms once their handles are known).
- **Us vs. the portals** (`rankings` in report.json): the same 15 "homes for sale", "housing market" and "real estate" searches each week, with the position of our first result and of Zillow, Homes.com, Realtor.com and Redfin (first 10 results). Baseline 2026-10-26: Redfin ranks first on most "homes for sale" searches with narrow pages per city (price bands, townhouses, new construction, waterfront); the new site isn't live yet.
- **The website:** page counts by type and pages with a real change in the last 7/30 days (the sitemap's dates).

## Agent sites (/team/<agent>, /team/<agent>/sell, /team/<agent>/buy), October 2026

Every licensed agent (32) has a site inside the main site, like Sierra Interactive's agent subsites, so every link to an agent also strengthens huerkamphomegroup.com.
- **Home** (/team/<agent>, indexed when the agent has a bio or reviews): photo, bio, license, verbatim reviews, the areas they serve with this month's market numbers, newest listings there, contact form, and links to their Sell and Buy pages.
- **Sell** (/team/<agent>/sell) and **Buy** (/team/<agent>/buy): home-value form and new-listing alerts with searches in their areas. Noindex: they're near-identical for every agent.
- **Areas:** `src/data/agent-sites.json` (`areas`, community slugs) if set; else towns named in their bio (plus the nearest communities when the bio names only one or two); else the team's core south-metro areas (`defaultAreas`).
- **Lead routing:** forms on an agent's pages send `agentSlug`. A visitor who opens an agent's pages (or any link with `?agent=<slug>`) is "working with" that agent for 30 days: a bar shows the agent at the top of every page, and every form anywhere on the site carries the agent. `src/lib/lead.mjs` then assigns the lead to that agent in Follow Up Boss (`person.assignedTo`, the agent's name or `fubName` in agent-sites.json) and tags it "Team lead" and "Agent site: <name>". Only licensed agents on the team can be assigned. Visitors can dismiss the bar (×), which clears it.
- **Share links:** agents share huerkamphomegroup.com/team/<their-slug>. For any other page, add `?agent=<their-slug>` (e.g. /lake-homes?agent=jason-oliver).

## Homes for sale pages (/homes-for-sale/..., /homes/<address>), October 2026
Thousands of pages built from the MLS feed, so we compete with Zillow, Homes.com and Realtor.com on "homes for sale in <place>" searches.
- **Switch:** nothing is built until `MLS_PUBLIC` is set in Netlify, together with the live `REPLIERS_API_KEY`. `MLS_PUBLIC=preview` builds every page but keeps them out of Google (noindex, left out of the sitemap); `MLS_PUBLIC=yes` makes them public. Set either only after the NorthstarMLS IDX license is approved.
- **Data:** `src/lib/mls-feed.mjs` downloads every active listing once per build, sorts each into a community, Minneapolis/Saint Paul neighborhood, ZIP and lake (inside 200 m of the DNR shoreline), and drops homes outside our communities.
- **Pages** (`src/data/listings.ts`):
  - `/homes-for-sale`: every community with its count.
  - `/homes-for-sale/<community>` plus narrower pages: 13 price bands, luxury, 6 home types, 3+/4+/5+ bedrooms, new construction, lakefront and 1+ acre.
  - `/homes-for-sale/<city>/<neighborhood>` with price and type pages.
  - `/homes-for-sale/zip/<zip>`.
  - `/homes/<address-mls>`: one page per home, with photos, facts, how its price compares with the same kind of home in the community, its lake, neighborhood and market report, similar homes, and a form that reaches Follow Up Boss as a Property Inquiry with the home attached.
- **Quality rules:** a page exists only if it has a home. Google sees it only if it has at least 5 homes and is narrower than its parent page, which keeps out thin and duplicate pages. Every page opens with a one-sentence answer, has quick answers (FAQ schema) and adds local facts the portals don't have.
- **Wiring:**
  - Community, neighborhood and lake pages show the homes inside the page and link to these pages.
  - The menu and footer get "Homes for sale by city".
  - llms.txt lists counts and median prices (live mode only).
  - Sitemap dates come from each listing's last MLS update.
- **Freshness:** `netlify/functions/rebuild.mjs` rebuilds the site at 6 AM, 11 AM, 4 PM and 9 PM Central (hourly 8 AM-10 PM until Nov 9, 2026, when the Netlify account ran past its plan's usage and the site was paused). It needs `BUILD_HOOK_URL` (Netlify > Build & deploy > Build hooks). Each rebuild takes a few minutes of Netlify build time, so check the plan's monthly build minutes.
- **Testing without the MLS:** run `MLS_FIXTURE=<file of sample listings> npm run build` locally. Netlify refuses the sample file. Pages built from it say "Sample data".

## Comparison pages (/compare), October 2026
"Lakeville vs. Apple Valley"-style pages. Web searches for these comparisons today return hockey scores and thin data sites; Zillow, Homes.com, Realtor.com and Redfin aren't in the top 10, so this is open ground.
- **Pages** (`src/data/compare.ts`, `src/pages/compare/[...path].astro`):
  - every pair of communities within 15 miles: 2,645 pages at `/compare/<a>-vs-<b>`;
  - every pair of touching Minneapolis/Saint Paul neighborhoods: 277 pages at `/compare/neighborhoods/<a>-vs-<b>`;
  - one table per community against all of its neighbors: `/compare/<community>`;
  - a hub at `/compare`.
- **Each pair page includes:**
  - an answer-first summary of price, speed of sale, age of homes and drive to downtown;
  - side-by-side tables: housing market (Minneapolis Area REALTORS®), the homes (Census ACS) and the place (population, drive times, lakes);
  - school district names, with no ratings;
  - quick answers with FAQ schema;
  - links to both guides, market reports and homes for sale;
  - more comparisons;
  - a lead form that reaches Follow Up Boss tagged "Comparing places".
- **Fair housing:** places are compared only by homes, market and location. Income, age, education and school ratings are never shown.
- **Indexing:** Google sees a pair only if both places had at least 30 sales in 12 months (20 for neighborhoods), so the numbers are stable. That is 1,959 pages today; the rest stay noindex.
- **Linking:** community and neighborhood pages link to their comparisons. The Communities menu and footer have "Compare". llms.txt lists the section.
- **Updates:** pages refresh automatically with the monthly market report. The sitemap date follows the report.
- **Tracking:** three "vs" searches were added to the weekly portal tracker in the results report.

## Market report archive (/market/<area>/<yyyy-mm>), October 2026
Every past month's Minneapolis Area REALTORS® report keeps its own page, so searches like "Burnsville housing market March 2026" have an answer.
- **Pages** (`src/pages/market/[...path].astro`):
  - `/market/<yyyy-mm>`: every city and neighborhood that month.
  - `/market/<city>/<yyyy-mm>`: one city.
  - `/market/minneapolis/<neighborhood>/<yyyy-mm>`: one Minneapolis neighborhood (Saint Paul planning districts use the same pattern).
  - The newest month stays on the main report pages, so there are no duplicates.
- **What each page shows:**
  - a short summary of that month: sales, median price against a year earlier, days on market, supply, and the 12-month figures;
  - where the city ranked by median price among cities with 10+ sales;
  - the price chart up to that month and the full table, including the region's median;
  - quick answers with FAQ schema and Dataset schema;
  - previous/next month links and every month.
- **Indexing:** months with fewer than 10 sales stay noindex because one or two sales swing them. Today that leaves about 1,000 of the 2,354 archive pages indexed.
- **Growth:** nothing to do. When the monthly routine adds a new month, the previous one becomes an archive page automatically, adding about 240 pages a month. Sitemap dates use the date each report came in.
- **Linking:** each city's report, the /market hub and each neighborhood guide link to their past months. llms.txt describes the archive.

## Downsizing & 55+ (/downsizing), October 2026
A section for longtime homeowners: people downsizing, retiring, moving to one-level, 55+ or co-op living, or selling a parent's home.
- **Pages:** `/downsizing` (hub), 11 guides at `/downsizing/<guide>` (content in `src/data/downsizing.ts`), and a printable `/downsizing/checklist`.
- **Each guide:**
  - a direct answer first;
  - steps with a table of contents;
  - quick answers with FAQ schema and Article schema;
  - official sources for every figure (IRS Topic 701 and Publication 523, Minnesota Department of Revenue, Minnesota Statutes, 24 CFR 100.305);
  - Jason's retirement videos and the team's existing downsizing posts.
- **Leads:** every page ends with "Get your free downsizing plan". The form asks for address, who it's for (myself / a parent / an estate), timeline and next home type. It reaches Follow Up Boss as a Seller Inquiry tagged "Downsizing", with the guide as the topic. The phone number is shown prominently.
- **Linking:** the Sell menu and footer link the section, as does a band on /sell. llms.txt lists every guide.
- **MLS pages:** a "One-level homes for sale in <city>" facet is ready for when the MLS feed is on.
- **Content rules:**
  - guides describe homes, money and steps, never which places suit which people (fair housing);
  - tax and legal points say to confirm with a CPA or attorney;
  - reverse mortgages are left out because the team is a Ramsey Endorsed Local Provider.

## Commute pages (/commute), October 2026
"Living in Lakeville and commuting to downtown Minneapolis".
- **Destinations:** downtown Minneapolis, downtown Saint Paul, MSP Airport and the University of Minnesota. Mall of America appears as a fact but has no pages of its own. University of Minnesota drive times were added with `scripts/add-drive-destination.py`, using the same OSRM method as the other destinations.
- **Pages** (`src/data/commute.ts`, `src/pages/commute/[...path].astro`):
  - a hub at `/commute`;
  - one page per destination listing all 149 cities by drive-time band, with median sale price and days on market;
  - 596 city-to-destination pages, each showing:
    - the drive and its rank;
    - median price and the Census average commute;
    - "shorter drives at a similar price" (cities with a shorter drive whose median price is no more than 15% higher), linked to the comparison pages;
    - drives to the other destinations;
    - quick answers with FAQ schema;
    - a "Find a home that makes the drive easy" form (Follow Up Boss tags "Buyer lead" and "Commute search").
- **Indexing:** a city page is open to search engines only if the drive is 50 minutes or less. That is 511 of the 596 today.
- **Linking:**
  - each community guide's drive-time list links to its commute pages;
  - the Communities menu and footer have "Commute times";
  - llms.txt describes the section;
  - sitemap dates follow the monthly market report.
- **Caveat on every page:** times are light-traffic estimates from the city center; rush hour and your address change them.

## IndexNow, calculators, housing data and selling rules (2026-10-27)

- **IndexNow (Bing, ChatGPT search, Copilot):** `netlify/functions/deploy-succeeded.mjs` runs after every successful production deploy. It reads the live sitemap, sends only pages whose last-changed date moved (Netlify Blobs store `indexnow` remembers what was sent; the first run sends all ~4,800) to api.indexnow.org. It does nothing until www.huerkamphomegroup.com serves the key file `/56ee55cf631cd22cfd6bfd56e35556fa.txt`, i.e. until launch. Pause with `INDEXNOW=off`. Launch steps are in `docs/launch-checklist.md`.
- **Calculators (/calculators):** seller net proceeds, affordability (with the Ramsey 25%-of-take-home, 15-year guideline) and rent vs. buy. Defaults are all sourced: Minnesota deed tax 0.33% and mortgage registry tax 0.23% (+0.01% Hennepin/Ramsey ERF) from the Department of Revenue (`src/data/calculators.ts`); each city's effective property tax rate = Census ACS 2020–2024 median real estate taxes (B25103) ÷ median value (B25077) in `src/data/property-tax.json` (cities top-coded at $10,000+ fall back to the state rate); mortgage rates from Freddie Mac PMMS (`src/data/rates.json`); home price growth from the FHFA metro index (`src/data/hpi.json`). Commission, title fees and insurance start blank. Leads go to Follow Up Boss as `calc-seller` / `calc-buyer` / `calc-rentbuy` with the person's calculator numbers in "Calculator results."
- **Housing data (/data):** headline numbers, median price and months-of-supply charts (24 months), mortgage rates since 2000, FHFA index since 1995 with 1/5/10/20/30-year rates, and property tax rates by city, plus five CSV downloads (`/data/<name>.csv`, built from `src/lib/datasets.ts`) and Dataset structured data. Charts: `src/components/TrendChart.astro`.
- **Refresh:** `python3 scripts/update-rates.py` pulls the latest Freddie Mac and FHFA files (weekly/quarterly). The monthly market refresh already updates the market numbers. Add update-rates.py to the daily routine (it is safe to run daily).
- **Selling in Minnesota (/selling-in-minnesota) and "What's required to sell" on every community page:** `src/data/sale-rules.ts`, each city from its own website (checked 2026-10-27; Tonka Bay, Newport and Robbinsdale added 2026-10-28). Housing programs: Minneapolis, Saint Paul, Bloomington, Richfield, St. Louis Park, Maplewood, New Hope, Columbia Heights, South St. Paul. Sewer (I/I) programs: Golden Valley, West St. Paul, Orono, Mounds View, St. Anthony, Tonka Bay, Newport. Repealed: Hopkins (2021), Robbinsdale (2024, Ordinance 24-02). Not listed because we couldn't confirm from the city: Crystal (reported repealed 2015), Brooklyn Park (reported repealed ~2013), Roseville, Savage, Shorewood. The monthly SEO checkup re-checks this list every January. Cities without an entry say "we haven't confirmed a requirement; check with the city." Re-check the list every year. Statewide disclosures (seller disclosure, wells, septic, radon, lead paint, meth, CIC resale, deed tax) cite the statutes.

## Short sales & foreclosure (2026-10-28)

- **Pages:** /foreclosure (hub) and four guides from `src/data/foreclosure.ts`: /foreclosure/behind-on-your-mortgage, /foreclosure/minnesota-foreclosure-process, /foreclosure/short-sale (homeowners) and /foreclosure/buying-foreclosures (buyers). Same layout as the downsizing guides: direct answer first, steps, sources with the date checked, FAQ (FAQPage + Article schema), related blog posts.
- **Sources:** every legal point cites the Minnesota statute (580.021, 580.03, 580.04, 580.07, 580.23, 580.30, 582.032, 582.30, 504B.285, chapter 325N), the CFPB servicing rule (12 CFR 1024.41: 120-day and 37-day rules), IRS Publication 4681 (the forgiven-mortgage-debt exclusion ended for debt forgiven after 2025) or the Hennepin County Sheriff. Free counseling: Minnesota Homeownership Center, 866-462-6466. No promises to "stop foreclosure"; legal and tax points send people to an attorney, advisor or CPA. Reverse mortgages are left out (Ramsey ELP).
- **Leads:** the homeowner form (`foreclosure`) reaches Follow Up Boss as a Seller Inquiry tagged "Pre-foreclosure" and "Seller lead", with the situation and any sheriff's sale date; the buyer form (`foreclosure-buyer`) as a General Inquiry tagged "Buyer lead" and "Foreclosure buyer".
- **Links:** Sell menu and footer ("Short sales & foreclosure"), Homes menu ("Foreclosures & short sales" → buyer guide), a section on /sell, and /llms.txt.
- **Experience line (`EXPERIENCE`, Jason 2026-10-28):** the team has handled hundreds of short sales and works with Markve, Zweifel & Heinrich, PLLC (mzlawshortsales.com), whose short sale team has closed more than 4,000 Minnesota short sales since 2009 (the firm's own published figure). Jason confirmed 2026-10-28 that the firm is OK being named. Jason also described the firm as having done more short sales than anyone in Minnesota; that isn't published anywhere we could cite, so the site uses the firm's own count instead.
- **Re-check yearly** with the selling rules (laws and the IRS exclusion can change; update CHECKED in the data file).

## Security (2026-10-28)

- **Secrets** live only in Netlify environment variables; none are in the repository or its history (scanned 2026-10-28). `.env` files are ignored by git.
- **Packages:** `npm audit` clean after `npm audit fix` (was 12 issues in Vite, undici, Zod and others, mostly build tools).
- **Headers** (`public/_headers`, mirrored in `vercel.json`): nosniff, Referrer-Policy, Strict-Transport-Security, X-Frame-Options SAMEORIGIN + CSP frame-ancestors 'self' (no one can frame the site), Permissions-Policy (no camera, microphone, payment, USB).
- **Functions:** /api/search (once on) reads only the build's listing index, never the Repliers key, with validated filters and a CDN cache keyed on the filter names. /api/lead accepts posts only from the site's own domains, Netlify previews and localhost (others get 403), plus the honeypot and timing spam checks. /api/report and /api/listings debug need the passcode in the x-report-key header (timing-safe compare; never in the address). /api/listings returns nothing before MLS_PUBLIC=yes, and its CDN cache varies only on lake/mls so junk query strings can't run up Repliers calls.
- **Recommendation:** use a long random REPORT_KEY (20+ characters); the passcode is the only lock on /report.
- **Daily security check** routine re-checks all of this every night (see the routines table).

## Own home search on Repliers, replacing Ylopo (built 2026-10-28, switches on with MLS_PUBLIC)

Jason decided the site should use Repliers (NorthstarMLS) only, not Ylopo. Everything is built; nothing changes on the
live site until `MLS_PUBLIC` is set to `yes` (or `preview`) in Netlify together with `REPLIERS_API_KEY`, which waits on
the broker's NorthstarMLS IDX license, the required disclaimer/logo, and Repliers confirming the feed. That one switch
(`OWN` in `src/data/search.ts`) moves the whole site over:

- **/home-search** (`src/pages/home-search/[...rest].astro`, runtime `src/scripts/home-search.ts`, map `src/scripts/search-map.ts`):
  filters for place (city, Minneapolis/Saint Paul neighborhood, lake, ZIP from links), price, beds, baths, home type,
  lakefront, new construction, 1+ acre and the team's own listings; sort; list or map (MapLibre, one dot per home, "Search
  this map area"); 24 per page. Filters live in the address, so every link opens a ready-made search. Noindex (the
  homes-for-sale pages are the ones built to rank). Every card shows "Listing courtesy of <brokerage>" and the MLS notice.
- **/api/search** (`netlify/functions/search.mjs`): answers from the listing index each build writes
  (`.cache/search-index.json`, bundled via `netlify.toml` included_files; shared rules in `src/lib/search-index.mjs`).
  No Repliers call and no API key per search; validated input; CDN cache keyed on the filter names only. Serves nothing
  unless MLS_PUBLIC is yes/preview. Listings refresh with each build (twice a day with BUILD_HOOK_URL).
- **Every Ylopo link** (`src/data/ylopo.ts`, `lakes.ts`, `neighborhoods.ts`, menus, footer, home page, Buy page search
  box, blog "Search homes", 404, compare, commute, market and agent pages) returns a /home-search link instead.
  Old blog posts that link to search.huerkamphomegroup.com are re-pointed at build time (`src/lib/own-search-links.mjs`);
  their words stay as written.
- **Every Ylopo widget** (`YlopoListings.astro`) renders the same homes from the feed into the page at build time
  (`src/data/own-listings.ts`): the team's listings on the home page (brokerage Keller Williams Preferred + an agent on
  the team roster), newest homes in our markets, community, neighborhood, lake and agent pages. No Ylopo script loads.
- **New-listing alerts:** the form under every search sends the saved search (its link and a plain summary) to Follow Up
  Boss as a Property Search tagged "Buyer lead" and "Listing alert". Automatic emails of new matches are not built yet;
  options are Repliers' saved-search alerts or the team's own email from Follow Up Boss.
- **Privacy page** names Repliers (listing data and photos) instead of Ylopo search when the switch is on.
- **Still on Ylopo's side, Jason's call:** search.huerkamphomegroup.com (DNS points at Ylopo) and Ylopo ads/texting.
  If Ylopo is cancelled, point that subdomain at Netlify and add a redirect to /home-search so old links keep working.
- **Testing without the MLS:** `MLS_FIXTURE=<sample listings file> npm run build` builds the switched-on site locally
  (refused on Netlify).

## NorthstarMLS display rules (2026-10-28)

Built from the RMLS Rules and Regulations (effective January 1, 2025), Section 12, and the Broker Reciprocity
Information and Technical Agreement (section 6 and Appendix D). Everything lives in `src/data/mls.ts`.

- **License agreement (EULA):** /license-agreement has RMLS's required text word for word, with Keller Williams
  Preferred Realty as Broker and the "developer" clause left out (no outside web vendor builds the site), plus the
  required DMCA paragraphs and the contingency definitions. Every listing block (`data-idx`) is covered until the
  visitor clicks **I AGREE**, once per visit (a session cookie shared by all tabs, cleared when the browser closes; not longer, because the EULA covers "the current viewing session"); /api/search answers only after that.
- **Disclosures** (`src/components/IdxDisclosure.astro`) under every listing display: the Rule 12.3(i) disclaimer, at
  least as large as the largest listing text (card prices 1.2rem; home pages cap price and stats at 1.35rem and set the
  disclaimer at 1.35rem, in the plain text font; made compact Nov 11, 2026 at Jason's request; smoke step "MLS disclaimer size"); the data-source explanation with the Broker Reciprocity logo; the "only listings in our
  communities" note; last-updated time; link to the EULA. Listing pages add the RMLS copyright notice and the listing
  broker and MLS number right after the property information, keep the contact form and our own analysis ("How it
  compares", with its source and the not-an-appraisal disclaimer) in a separate section below.
- **Thumbnails** (`ListingCard.astro`, the search page): other brokerages' listings show only photo, price, address,
  MLS number, listing brokerage and the thumbnail logo (Rule 12.3(f)); Keller Williams Preferred Realty listings show
  everything. `OTHER_THUMB_DETAILS` in mls.ts turns details back on if NorthstarMLS confirms in writing that's allowed.
- **Logos:** `public/mls/br-logo.jpg` is RMLS's own Broker Reciprocity logo, taken byte-for-byte from RMLS's "Broker Reciprocity Information & Technical Documentation" (Jason's copy, received 2026-11-03); never edit, recolor or crop it (Appendix A). It shows 35 px tall in the disclosures and listing pages, and 18 px tall on cards and map pop-ups of other brokerages' listings. If RMLS supplies the separate "little black house" thumbnail, save it unaltered as `public/mls/br-thumb.png` and cards use it instead (`src/data/mls-logos.ts`).
- **Seller choices:** "Advertising: No" listings are dropped; "Display Address: No" listings show no street, no map
  point and an address-free page address (`sellerChoices` in src/lib/mls-feed.mjs, reading Repliers' `permissions`).
- **Other rules:** at most 500 listings per search answer (Rule 11.8); refresh every hour from 8 AM to 10 PM Central, 15 times a day (rebuild.mjs, Rule 12.2(f): at least every 12 hours; the overnight gap is 10)
  requires 12); $1 auction prices show "Auction"; contingencies are shown on the listing page; no wording that says or
  implies the public can search the MLS (Rule 13.1(b)); footer says "Licensed in Minnesota" (Rule 12.2(h)).
- **Repliers:** confirmed full NorthstarMLS access on the "standard" key (email, 2026-10-28).

## Google Analytics (2026-10-28)

- GA4 property **G-YY1H36L83S** (`site.ga4` in src/data/site.ts), a stream of the property "JHMN - Jason Huerkamp in Burnsville MN - GA4" (340994799) under jason@hhgus.com, connected to Open SEO (Nov 10, 2026). The site checks answer GA and Meta Pixel hits themselves, so test runs aren't counted as visitors. The tag runs only on huerkamphomegroup.com and
  huerkamphomes.com (not Netlify previews or local tests), and its library loads 1.5 seconds after the page so speed
  scores hold.
- Every website form sends a `generate_lead` event (form name and page). Mark it as a key event in GA4 (Admin → Events)
  to count leads, and import it into Google Ads once the Ads conversion label is set up.

## Selling by owner (FSBO), replacing the Lovable site (2026-11-02)

- Jason is retiring the team's Lovable FSBO site (home page, FSBO guide, forms library, about, contact; the guide and
  forms sat behind an account sign-up). Its ideas now live here, ungated so Google and AI search can read them:
  /for-sale-by-owner (hub) and three guides in `src/data/fsbo.ts`: how to sell by owner step by step, the FSBO
  paperwork checklist (built from the statewide list in `src/data/sale-rules.ts` plus MDH well and radon pages and the
  Revenue eCRV page), and an honest FSBO-vs-agent comparison (NAR 2025 Profile: 91% of sellers used an agent).
- **Not carried over, on purpose:** the Lovable site's testimonials and numbers (28 years, $164M and 463 sales in 2026,
  "median saved $12,150") couldn't be verified, and its "forms without the brokerage logos" library: the site links the
  official government forms and publications instead and sends people to an attorney or title company for the
  purchase agreement and deed. It also showed the old phone number (612) 502-7653.
- **Leads:** the "free second opinion" form (`fsbo`) reaches Follow Up Boss as a Seller Inquiry tagged "FSBO" and
  "Seller lead", with where the seller is in the process.
- **Links:** Sell menu and footer, a section on /sell, and /llms.txt.

## Ylopo privacy policy page (2026-11-02)

- /privacy/ylopo shows Ylopo's privacy policy word for word (Ylopo's revision of February 25, 2026), as Jason supplied it,
  in `src/data/policies/ylopo-privacy.md`. It covers Ylopo-run services: the home search at search.huerkamphomegroup.com
  until the MLS switch, ads, Facebook/Instagram lead forms and the "Local Home Search" Facebook app. Kept out of search
  results (Ylopo's standard text). Replace the file only with a newer version from Ylopo; don't edit it.
- /privacy stays the website's own policy and links to it. Once the site's own IDX is on, Ylopo is listed there only for
  ads and lead follow-up.

## Manage cookies (2026-11-02)

- /cookies lists what the site stores in a visitor's browser: Google Analytics cookies (_ga, _ga_<ID>, 2 years per
  Google), the NorthstarMLS license agreement flag (session storage), the "your agent" memory (30 days) and the
  analytics choice itself; plus YouTube (privacy-enhanced, loads on play), maps, and Ylopo or Repliers depending on
  the MLS switch. Its switch turns Google Analytics off or on (localStorage "hhg-analytics"); turning it off also
  deletes the _ga cookies. A browser's Global Privacy Control signal turns analytics off automatically.
- Linked from the footer ("Manage cookies") and the privacy policy. Add a row when a new tool is added (e.g. a
  Google Ads tag).

## Weekly site facts (Google reviews, team roster) — added 2026-11-03

Goal: numbers and people on the site are never stale.

- **Google rating and review count:** `netlify/functions/google-rating.mjs` (`/api/google-rating`) asks Google's Places API for the team's current rating and count and returns only those public facts (cached a day). It needs `GOOGLE_PLACES_API_KEY` in Netlify (a Google Cloud key restricted to "Places API (New)"; optional `GOOGLE_PLACE_ID`). Google blocks automated visits to Maps pages, so this is the only reliable source. Without the key it answers 503 and nothing changes.
- **Weekly routine "Weekly site facts check"** (Mondays): reads `/api/google-rating` on the live site and updates `summary.google` in `src/data/reviews.json` (rating, count, asOf) when it changed; checks every person in `src/data/team.json` against public sources (Minnesota Department of Commerce license lookup by license number, the team's Keller Williams roster); reports anyone who seems to have left, joined or changed title. Number changes publish directly; roster changes go on a review branch `claude/team-YYYY-MM-DD` and wait for Jason's OK (people's names, photos and bios are never changed without him).
- The "39 agents and staff" figure is counted from `team.json`, so it updates itself when the roster changes. Review text stays verbatim and is only ever added by hand from Google.
- Jason can also just say in chat "X joined / X left / X's new title is ..." and the roster is updated the same way.

## Home search layout (2026-11-03)

At Jason's request /home-search now looks like the big portals (Zillow-style): a search box (city, neighborhood, lake or ZIP) and filter buttons (Price, Beds & baths, Home type, More, Save search) across the top; the map on the left and the list on the right on a computer; on a phone the list, with a Map / List button. The map shows red dots when zoomed out and red price tags when zoomed in, a "500 of N homes on the map" note when the 500-pin limit applies, and "Search as I move the map" (on by default). Pointing at a card lights up its home on the map. The NorthstarMLS disclaimer stays under the list at full size.

## Launch address: www.huerkamphomes.com (decided 2026-11-03)

Jason chose **www.huerkamphomes.com** as the site's address (not huerkamphomegroup.com). The code now uses it for canonical links, the sitemap, robots.txt, schema, IndexNow (deploy-succeeded.mjs) and the Search Console default (report.mjs: `sc-domain:huerkamphomes.com`; add that property in Search Console, or set GSC_SITE).

Netlify domains at launch: **www.huerkamphomes.com = primary domain**; huerkamphomes.com, huerkamphomegroup.com and www.huerkamphomegroup.com = domain aliases. `public/_redirects` (from scripts/write-redirects.mjs):
- every old Squarespace address on (www.)huerkamphomegroup.com → its new page on www.huerkamphomes.com, anything else keeps its path (forced);
- huerkamphomes.com ↔ www.huerkamphomes.com is left to Netlify (it forwards to whichever is primary; a rule here would loop while the bare domain is temporarily primary);
- old Luxury Presence addresses → new pages, only where no new page has that address (not forced). Unknown addresses now get the 404 page instead of the home page (better for Google).
`node scripts/check-launch.mjs` checks all 406 + 556 old addresses. search.huerkamphomegroup.com (Ylopo) and email addresses stay on huerkamphomegroup.com, so that domain must stay registered and its DNS kept. The Follow Up Boss lead source is "huerkamphomes.com" (src/lib/lead.mjs SOURCE; it was "huerkamphomegroup.com" until 2026-11-07, when Jason kept huerkamphomegroup.com as a separate site with its own leads). FUB lead flow for the new source name is set in FUB (Admin > Lead Flow).

## Sold homes (built 2026-11-03; NorthstarMLS sold content, notice of Aug 21, 2026)

- **Where:** a "For sale / Sold" switch on /home-search (sold homes on the map and list, filter "Sold in the last 3 months to 2 years", by city, ZIP, price, beds, baths and map area), and "What did homes in <city> sell for?" (6 most recent sales) on every community page.
- **How:** netlify/functions/sold.mjs (`/api/sold`) asks Repliers when someone looks (status U, lastStatus Sld, minSoldDate, sortBy soldDateDesc, city/zip/map, min/maxSoldPrice, minBedrooms, minBaths) and caches each answer for a day on Netlify's CDN, so the hourly rebuilds stay fast. Needs REPLIERS_API_KEY (Functions scope) and MLS_PUBLIC yes/preview, and the visitor's I AGREE, like all listings. **After the first deploy with the live key, check one answer** (e.g. the Burnsville community page or /home-search?status=sold); if Repliers names a parameter differently, adjust repliersParams in src/lib/sold.mjs.
- **Rules (src/lib/sold.mjs, tested):** only Sold/Comp Sold, never expired/cancelled/TNAS; 2 years at most (NorthstarMLS allows 3, but our Repliers feed has 2 years of sold data without the $149/month Archived Data add-on, per Repliers 2026-11-04); never "Advertising: No"; no address or map point for "Display Address: No"; only the Attachment A fields (list office name required; no square feet, list price, days on market or description); other brokerages' sold cards show only photo, sale price, sold date, address, MLS number and listing office (Rule 12.3(f), as for homes for sale); every display has the Broker Reciprocity disclosures and "This home sale information is not an appraisal, competitive or comparative market analysis, CMA or home valuation." Sold homes get no page of their own (cards and pop-ups are not links). Any future value estimate must be called an "estimate" (never CMA/appraisal) and carry that sentence.
- **Comingling (Rule 12.3(k) as revised Aug 17, 2026; 12.3(o) deleted):** MLS listings may now be shown together with listings from other sources in one search, as long as the Broker Reciprocity rules are followed for the MLS ones. Not used yet; it would allow adding the team's off-market or coming-soon homes to the search later.

**Checked against RMLS's Broker Reciprocity Information & Technical Documentation (rev. Nov 2016), 2026-11-03:** EULA with I AGREE before any listing data (6.1.4, Appendix D, exact text) ✓; source disclosure with the BR logo (6.1.1) ✓; "deemed reliable but not guaranteed" (6.1.2) ✓; copyright notice option B (6.1.3) ✓; DMCA paragraphs (6.1.5) ✓; partial-database and update-frequency disclosures (6.2) ✓; contingency type shown (10) ✓; auction shown as "Auction", never $1 (16) ✓; seller choices Advertising and Display Address (13) ✓, and the site has no automated valuations or consumer comments, so "Allow Auto Valuation Display" and "Allow Consumer Comment" need nothing yet (if either is added, honor those fields); brokerage branding is the most prominent on every page ✓. Where that 2016 document is older than RMLS's 2026 notices, the newer ones apply: sold homes up to 3 years and Comp Sold allowed (Aug 21, 2026; the 2016 text says 2 years), and comingling allowed (Aug 17, 2026). Not used: open houses (needs "Open House information is subject to change without warning."), rentals, Down Payment Resource icon, ListTrac (RMLS asks for its tracking code on listing pages; optional, needs a ListTrac account).

## Saved searches and new-listing alert emails (built 2026-11-03; Repliers Professional)

- **Saving:** every new-listing alert form (map search, community pages, homes-for-sale pages) still sends the lead to Follow Up Boss through /api/lead; when the site's own MLS search is on, it then also saves the search at Repliers (`POST /api/alerts/save`, netlify/functions/alerts.mjs). The visitor picks how often: as soon as listed, daily or weekly. Price changes are included; sold notices are off.
- **What's saved:** the area (map box if the map was moved, else the city/neighborhood/lake outline from src/data/geo), price range, beds, baths, condo-only. Repliers alerts can't use lakefront, new construction, 1+ acre or "our team's listings"; ZIP codes need a map area. Repliers refuses a search with over 100 current matches (406) and more than 5 searches per person; the visitor is told how to narrow it.
- **Clients:** one Repliers client per email, assigned to the team agent (REPLIERS_AGENT_ID if set in Netlify, else the first agent on the account, created as "Huerkamp Home Group" leads@hhgus.com if there is none).
- **Email links (Repliers defaults, confirmed by Repliers 2026-11-03):** /listings?searchId&token&email (opens the map search), /search?... (same, with an "Update my alert" bar), /listings/property?mlsNumber&boardId&searchId&matchId&email (the home's page, or "no longer for sale"), /profile?token&email ("My alerts": frequency, edit, delete, unsubscribe all), /unsubscribe?email&token (one button). The token is checked with Repliers (GET /messages?token) and every change is limited to that person's own searches.
- **Still to do before emails go out:** Repliers sets up alerts.huerkamphomes.com (TXT record first, MX after verification, in GoDaddy) and the NorthstarMLS agreement must list www.huerkamphomes.com. After the first live deploy, save a test search and check it appears in the Repliers dashboard. Optional later: brand the email template (Repliers "Email Template Syntax Guide").
- **Repliers add-ons (not bought):** Estimates (automatic home values; NorthstarMLS requires the "not an appraisal" sentence and honoring "Allow Auto Valuation Display: No"), Archived Data (history beyond 2 years; without it sold homes go back about 2 years), LiveBy (boundaries/schools/demographics; the site has its own boundaries and, for fair housing, no school rankings or demographics), Public Record Data (owner/tax/parcel data). **Public Record & Parcel Data ($199/month, US only; asked Nov 18, 2026):** Repliers (Adrian) says it has "recorded sale and transfer information" per parcel, refreshed quarterly, for the NorthstarMLS area; completeness of sale price/date per county unconfirmed; whether public-record sales may go on indexable pages (no sign-in) and what attribution is needed is unconfirmed, and Jason asked Repliers to confirm in writing. Plan if both are yes: a separate "Recent sales from county records" section on city, neighborhood, condo-building and lake pages, labeled public record, never mixed with NorthstarMLS content or on listing pages. Jason to check Hennepin/Dakota parcels in the Repliers Developer Playground (Locations, source PublicRecord, type property). **Repliers answer (Adrian, Nov 23, 2026):** yes, public-record data may be displayed, with a clear label that it doesn't come from the MLS; "Source: Public Record Data" is enough. Still open: how many years of sales it covers, and a trial or sample pull to check that Dakota/Scott/Hennepin sale prices and dates are filled in before subscribing. **Coverage test (Nov 24, 2026, add-on on, "standard" key):** 600 Burnsville and 408 Lakeville parcels sampled near each city's center. A last sale price and date: 62% of Burnsville parcels, 66% of Lakeville (Minnesota records the price on every deed, so the rest are mostly homes not sold in the records' span, plus commercial and public land). Mostly 2010s and 2020s sales, plus the sale before. Newest sale in the data: June 12, 2026, so the data runs about 5 months behind (quarterly refresh); only about 2% of parcels show a sale in the last 12 months. Records include owner names: never show them. Best fit: "last sold for $X in [year]" on the home-value page and on city or neighborhood pages, not a "recent sales" list (too far behind). **Built Nov 24:** /home-estimate shows "County records: this home last sold for $X in [month year]" (netlify/functions/public-record.mjs, src/lib/public-record.mjs), in its own box labeled "Source: Public Record Data". **Condos and townhomes (Nov 24):** when several county records share the street address, the unit the visitor typed ("#204", "Unit 204", "Apt 3B") picks the right one (from the record's unitNumber field or the end of its street address); with no unit typed, or a unit not on file, the box stays hidden. The unit is taken off before the Census lookup. A very large building may have more than the 100 records Repliers returns per lookup, so some units can still be missed. Tests: tests/public-record.test.mjs (`npm test`, also step 0 of preflight). **Tried and dropped:** city-wide "typical recorded sale price" figures. A city can't be pulled whole (18,000 to 290,000 records), samples of about 1,000 records (about 100 recent sales) moved 5 to 10% between runs because Repliers returns records in a different order each time, Apple Valley's records are mostly filed under another city name, and Minneapolis and Saint Paul can't be paged through. The Minneapolis Area REALTORS medians on the market pages already cover every sale, so a noisier county figure next to them would only confuse.

## Open houses, favorites, showings and payment estimate (built 2026-11-03)

- **Open houses:** the feed now asks Repliers for `openHouse`; src/lib/open-house.mjs keeps only upcoming **public** open houses (never broker/agent/office opens; NorthstarMLS BR documentation section 11) and formats them ("Sat, Nov 8 · 1–3 PM"). Shown as a red badge on cards, a box on the listing page (with "Open House information is subject to change without warning." and the hosting brokerage), an "Open houses" filter on /home-search, and pages /open-houses and /open-houses/<community> (rebuilt hourly; a city page exists while it has an open house and is indexed with 3 or more). The note is also in every MLS disclosure. Not in saved-search alerts (Repliers can't filter on it).
- **Favorites (♡):** hearts on every listing card and listing page. The first heart opens a short form (a Follow Up Boss lead, type "Saved Property", tags Buyer lead + Saved home), then each heart saves the home to the person's Repliers favorites (`/api/alerts/favorite`, `/api/alerts/unfavorite`) and tells Follow Up Boss again. "My alerts" (/profile) lists saved homes. The browser remembers hearts (localStorage).
- **Showings:** the listing page's form is now "Schedule a showing" (day from the next 10 days, morning/afternoon/evening, in person or video) and goes to Follow Up Boss as a Property Inquiry tagged "Showing request". A "Schedule a showing" button sits under the price.
- **Payment estimate:** src/components/PaymentEstimate.astro on every listing page (in our own section, not the MLS block): principal and interest at this week's Freddie Mac 30-year rate (src/data/rates.json), down payment and rate adjustable, plus the listing's taxes and association fee; labeled an estimate, not a loan offer; "Get pre-approved with Ken Rife" goes to /buy#lender.
- **Agent pages (/team/<agent>):** "<First>'s listings" (active listings with our brokerage and that agent as listing agent, from the feed) and "Homes <First> sold" (their listings sold in the last 12 months, `/api/sold?agent=<slug>`, Repliers `agent` filter, then kept only where they were the listing agent with our brokerage; NorthstarMLS doesn't allow showing the selling agent on sold homes, so buyer-side sales can't be listed).
- **Listing photos:** every photo the MLS has (no limit; src/lib/mls-feed.mjs). src/components/PhotoGallery.astro: main photo with arrows, "3 / 30" counter and "See all N photos"; clicking opens a full-screen viewer (arrows, keyboard, swipe, Esc). Only the first photo loads with the page.

- **YouTube on every build (2026-11-03):** netlify.toml's build command runs scripts/update-youtube.py first (60-second limit, skipped if YouTube can't be reached), so a new video or Short appears with the next hourly rebuild (8 AM-10 PM Central) instead of the next morning. The daily routine still commits youtube.json and reports new long videos that need notes.
- **Listing panel on the map search:** on a computer, clicking a home (card or map pop-up) opens its page in a panel over the search with "‹ Back to search" (the browser Back button and Esc work too); the address changes to the home's page so it can be shared. Inside the panel the page hides the site header and footer (`?embed=1`, src/layouts/Base.astro). Phones open the normal page. Listing photos on a computer: one large photo and four small ones with "See all N photos".

- **2026-11-03 launch decision:** huerkamphomegroup.com **stays on Squarespace for now** (Jason). It is not a Netlify alias and its GoDaddy records are unchanged, so the huerkamphomegroup.com rules in public/_redirects do nothing until it is added as an alias later. Live checks of the old Squarespace addresses (`check-launch.mjs --live`) will fail until then; that's expected. The NorthstarMLS/Repliers agreement now names www.huerkamphomes.com only, so MLS data must not be shown on the Squarespace site (the Ylopo search at search.huerkamphomegroup.com has its own license). Note for SEO: the blog posts copied from the Squarespace site now exist on both domains; forwarding huerkamphomegroup.com later (add the two aliases, then the GoDaddy A and www records) lets Google consolidate them on huerkamphomes.com.

## Sign-up wall after 7 homes (2026-11-04; 3 homes since 2026-11-11)

- **What:** a visitor can open 7 different home pages; the 8th asks for first and last name and email (phone optional, call/text consent optional as on every form) before they can keep looking. There's no close button and Esc doesn't close it; "Call or text (612) 843-9620" is offered instead. Change the number in `FREE_VIEWS` (src/data/search.ts).
- **Lead:** goes to Follow Up Boss as "Registration" (form `register`, tags Buyer lead + Website registration) with the home they were trying to open.
- **Never shown to:** anyone this browser already knows (sent any lead form, saved a home, or arrived from one of our alert emails), search engines (no storage, so every crawl is a first visit, and the page content is in the HTML either way), or before I AGREE. Each home counts once; counts live in this browser only (src/scripts/register.ts).

## Sign in with an email link (2026-11-04)

- **What:** "Sign in" in the top bar (and phone menu) opens /account: type an email, get a link that works for 30 minutes, and you're signed in on that device for 90 days. No passwords. Someone new is asked for their name; that creates their client at Repliers under the team agent and sends a "Registration" lead to Follow Up Boss. Signed in, the top bar says "My account" (/profile: saved searches with frequency, edit, delete; saved homes; sign out), hearts save in one click, and lead forms come filled in.
- **How:** netlify/functions/account.mjs (start, verify, me); tokens are signed with HMAC and not stored (src/lib/session.mjs). A session token is accepted anywhere the alerts API takes an alert-email token, so My account is the same page alert emails link to.
- **Sending:** the sign-in email is a Repliers message from the team agent (POST /messages, confirmed by Repliers 2026-11-04). Repliers adds ?token= to the link; /account/verify trades it for a session (GET /messages?token= gives the client). The same token comes on every alert email link, so clicking any alert email signs the person in too. Repliers sends only after alerts.huerkamphomes.com is verified and the client has email on. Optional: RESEND_API_KEY switches the sign-in email to Resend instead; ACCOUNT_SECRET (any long random text) signs sessions, otherwise derived from the Repliers key.

## NorthstarMLS license and domain (2026-11-04)

- The NorthstarMLS agreement (through Repliers) names huerkamphomegroup.com. Repliers (Patrick, 2026-11-03) said it was fine to leave it as is, with huerkamphomegroup.com to be redirected to huerkamphomes.com later. Jason confirmed on 2026-11-04 that NorthstarMLS is good with listings showing on www.huerkamphomes.com. If NorthstarMLS or Repliers ever asks, add www.huerkamphomes.com to the agreement (Jimly Harris, broker of record, may need to sign).

## Instant home value estimate, price-cut badges, recently viewed, spam protection (2026-11-04)

- **Instant estimate (/home-estimate):** the hero's "Get Your Home's Value" button opens it; /sell links to it. Two steps since Nov 12, 2026 (audit: "instant" must mean instant; Jason: "whatever you think is best"): (1) address, ZIP, kind of home, beds, baths and optional square feet show the range right away, no contact details; (2) a box under the range asks first/last name, email and phone (all required, as on /sell's home value form) to unlock the sales behind the number, an emailed copy and an agent's exact value. Step 2 is the "Home value request" lead in Follow Up Boss, with the home's details carried over in hidden fields. After I AGREE, netlify/functions/estimate.mjs asks Repliers for sales in that ZIP in the last 6 months (12 if too few) and src/lib/estimate.mjs keeps similar homes (same kind, bedrooms within one): range = 25th-75th percentile of price per square foot x the home's size (or of sale prices without a size), never narrower than ±5%. Shows the range, the middle, how many sales, and up to 6 of them under the sold rules (Rule 12.3(f) thumbnails, BR logo, listing office, the "not an appraisal ... home valuation" sentence and the BR disclosures). Always called an estimate. Fewer than 4 similar sales: no number, an agent follows up.
- **Price cut:** the feed asks Repliers for originalPrice (falls back to the old field list if refused: stats.noOriginalPrice). Every home page shows "Price cut $X · first listed at $Y"; the green "Price cut $15K" badge is on the team's own listings' cards only (Rule 12.3(f)). "Back on market" isn't shown: Repliers has no documented field for it (ask them).
- **Recently viewed:** home pages opened after I AGREE are kept on the device (12, newest first) and listed on My account (photo, address, MLS #, listing brokerage with BR logo; no price).
- **Sign-ups require first name, last name, email and phone** (sign-up wall, account sign-up, first heart, every saved-search/new-listing alert form).
- **Spam protection:** forms only from the site's own pages (origin check); hidden trap field; under 2.5 seconds is a bot; links in a name, link markup or 3+ links in a message are dropped quietly (src/lib/lead.mjs); Netlify rate limits per visitor: /api/lead, /api/account and /api/estimate 10 a minute, /api/alerts 30. Next step if spam ever gets through: Cloudflare Turnstile (free, invisible), which needs a site key and secret from Cloudflare.
- **Nov 15, 2026: random-letter bot leads** ("Xagmon Nwfuhthd", "Bidxi Wvdqlf") reached Follow Up Boss. Fixes: a post with no Origin header is now refused (browsers always send one; scripts posting straight to /api/lead usually don't); names with 2+ letter pairs that real names in any language don't use (src/lib/lead.mjs `randomName`, tested against English, Scandinavian, Polish, Somali, Hmong, Vietnamese and Igbo names) are dropped to spam-drops and emailed to the team as possibly real; the account sign-up now has the hidden trap field and real timing (it sent a fixed 99999 ms before). If bots still get through, Turnstile is the next step.

## One page per agent (2026-11-04)

- Each agent has one page, /team/<slug>, with "Selling" (#sell: instant estimate, value request) and "Buying" (#buy: map search, alerts) sections added to the bio, reviews, listings, sales and contact form. The old /team/<slug>/buy and /sell pages are gone; public/_redirects sends them to #buy and #sell (scripts/write-redirects.mjs). Opening the page makes the visitor "work with" the agent for 30 days, so leads from the site's search and estimate are assigned to them.

## Address search and home value offer (2026-11-05)

- **Ask (Jason):** typing your own address should at least move the map there, and ideally offer an estimate of what the home is worth.
- **Built:** the /home-search box and the home page search box accept a street address. `netlify/functions/geocode.mjs` (`/api/geocode`) looks it up with the free U.S. Census Bureau geocoder (no API key; Minnesota and western Wisconsin only; "MN" assumed when no state is typed; nothing stored). The map zooms to about a mile around the address with a red house marker, shows homes for sale in that area, and a card plus a map bubble offer "What's my home worth?", which opens /home-estimate with the address and ZIP already filled in. The estimate still asks for name, email and phone before showing the number, so every estimate is a lead.
- An address the geocoder can't find gets a plain message asking for the city (for example "123 Main St, Lakeville").
- **Address suggestions while typing (2026-11-05, Jason's ask):** on the home page, both the big search box and the "What's your home worth?" form suggest matching street addresses as you type, narrowing with each letter. `netlify/functions/address-suggest.mjs` (`/api/address-suggest`) uses Google Places Autocomplete with the existing GOOGLE_PLACES_API_KEY, limited to street addresses in Minnesota and western Wisconsin; the browser (src/scripts/address-suggest.ts) waits for a pause in typing and a house number plus two letters before asking. Picking one in the search box opens the map at that address; in the home value form it fills the street, city and ZIP (ZIP from the Census lookup). Cost: Google bills autocomplete calls after its monthly free allowance, so keep the Google Cloud budget alert on. Without the key, or if Google fails, the boxes still work by typing the full address.
- **Lead emails (2026-11-05, Jason chose "both"):**
  - *Homeowner estimate email:* when a home value lead arrives, `netlify/functions/lead.mjs` calls estimateLeadEmail in `netlify/functions/estimate.mjs` (after answering, via waitUntil), so it goes out even if the visitor never clicks I AGREE. It emails the person their price range (or that an agent will prepare it by hand), with SOLD_DISCLAIMER and the team's phone. It shows only the range and how many sales were used, never the sold homes. Sent as a Repliers message from the team agent (same system as sign-in and alert emails) until RESEND_API_KEY is set, then through Resend. People who unsubscribed are skipped. Wording: src/lib/notify.mjs.
  - *Team copy of every lead:* `netlify/functions/lead.mjs` emails leads@hhgus.com (or LEAD_NOTIFY_EMAIL) a copy of every form, as a backup to Follow Up Boss's own alerts; the subject starts "ACTION NEEDED" if Follow Up Boss refused the lead. Needs RESEND_API_KEY (Resend account with huerkamphomes.com verified) in Netlify. Verify the domain at Resend BEFORE adding the key: once the key is set, sign-in and estimate emails also go through Resend. Optional MAIL_FROM (e.g. "Huerkamp Home Group <homes@huerkamphomes.com>").
- **Cash offer and expired listing pages (2026-11-05, from the Kerby & Cristina review):** `/cash-offer` (form "cash-offer": the team takes the home to local and national investors it has worked with for over a decade, per Jason, and shows the best offer next to the estimated net from listing) and `/expired-listing` (form "expired", tags "Seller lead" + "Expired listing"; asks owners still listed with another brokerage to wait until that agreement ends). Both are in the Sell menu and footer, and the /sell cash section links to them. Wanted from Jason: real expired-listing success stories (with permission) to add to /expired-listing.

## Hot-buyer signals (2026-11-06)

Known visitors only (hhg-fav-me: any lead form, a heart, a sign-in or an alert-email click). src/scripts/hot.ts sends
to /api/lead, which passes them to Follow Up Boss as events on the existing person, by email only (never name, phone,
consent tags or agent, so the assigned agent and pond stay as they are), tagged "Hot buyer" plus the signal:
- "Hot: came back" (Visited Website): a visit 7+ days after the previous one (each time it happens).
- "Hot: repeat views" (Viewed Property): the same home opened on 3 different days (once per home), with the home.
- "Hot: saved a home" (Saved Property): every heart (src/scripts/favorites.ts, form "favorite").
No copy to the team inbox. Lead Claimer reads them from Follow Up Boss: notify the assigned agent, or offer the lead
to everyone when it sits in a pond (pond names from Jason). Visitors can turn it off on /cookies (hhg-activity), and a
Global Privacy Control signal turns it off; the privacy policy describes it.

**Activity feed (2026-11-11, Jason: "do with the new site what Ylopo does, and carry it into Follow Up Boss"):** the same
known visitors also send everyday browsing, like Ylopo: `activity-view` (Viewed Property with the home; once per home per
day) and `activity-search` (Property Search with the search summary and link, once the map search's filters sit still
8 s; once per search per day). Email only, tag "Website" only, no team copy. Sharing a home is a hot signal,
`hot-share` ("Hot buyer", "Hot: shared a home"; once per home per day). At most 40 sends a day and 4 a minute per browser
(/api/lead allows 10 a minute per visitor, so a real form still gets through). Smoke step "Known visitor: views and
searches reach Follow Up Boss". Privacy and cookie pages describe it. Jason doesn't want AI texting or calling: Fello
does that.

## Facebook/Instagram retargeting (2026-11-11, Jason: "one of the biggest things")

- **Meta Pixel** (src/layouts/Base.astro): PageView; ViewContent on every home (content_ids = MLS number,
  content_type home_listing, city, ZIP, price) so ads can show people the homes they looked at; Search on the map search
  (5 s after the filters settle); AddToWishlist for a heart; CompleteRegistration for a sign-up; Schedule for a showing
  request; Lead for every other form. Known visitors are matched by email/name/phone (advanced matching; the pixel
  hashes them in the browser).
- **Conversions API** (src/lib/meta.mjs, called from netlify/functions/lead.mjs after Follow Up Boss accepts the lead):
  the same lead from the server with hashed email/phone/name, IP, browser, _fbp/_fbc cookies and the browser's event id
  (Facebook counts it once). Needs **META_CAPI_TOKEN** in Netlify (Events Manager > pixel 2726990550925323 > Settings >
  Conversions API > Generate access token). Off for visitors who turned analytics off or send Global Privacy Control.
  Activity and hot signals never go to Meta.
- **Catalog feed** /feeds/meta-home-listings.csv (Meta "Home listings" catalog: Commerce Manager > Catalogs > Home
  listings > Data feed, scheduled daily). The team's own listings only; adding other brokerages' listings needs
  NorthstarMLS's written OK. Noindexed in public/_headers.
- **Team listings fix:** the MLS files most team listings under the agent name "The Huerkamp Home Group"
  (TEAM_AGENT_NAME in src/data/own-listings.ts); before Nov 11 the "our team's listings" filter found 0 homes.
- **Ads rules:** Facebook ads for homes run under Meta's Housing special ad category (no age, gender or ZIP targeting,
  no lookalike audiences); retargeting site visitors and customer lists is still allowed there.

## Brainerd lake homes (built 2026-11-07)

- **Pages:** /lake-homes/brainerd (hub), /lake-homes/brainerd/<chain> (Gull Lake Chain, Pelican Lake, Whitefish Chain) and one page per lake on each chain (8 Gull chain lakes, 13 Whitefish Chain basins). Linked from /lake-homes and the Homes menu.
- **Lakes:** scripts/build-north-lakes.py (Minnesota DNR Hydrography; chain membership sources in the script) writes src/data/north-lakes.json, src/data/geo/north-lake-shores.json (200 m shoreline zones) and north-lakes.geojson. Re-run only to add lakes.
- **Homes:** src/lib/north-lakes.mjs, at each build (cached 3 hours): nothing under $200,000 (Jason, 2026-11-07); NorthstarMLS active listings in each chain's map box that the MLS marks lakefront and whose map point is in a lake's shoreline zone; and lakefront sales from the last 24 months the same way, through soldCard() (all the sold-content rules). Kept apart from the Twin Cities feed, so they don't show up in city searches or counts. Active cards link to /homes/listing?mls=.
- **"Monthly updates":** the month-by-month sales table (homes sold, median, highest) and the counts update themselves with every build; nothing to do each month. Sold homes and listings sit inside the I AGREE listing block with the Broker Reciprocity disclosures and the "not an appraisal" sentence.
- **Leads:** the "monthly lake report" form sends a `lake-report` lead (tags Lake homes, Lake report, Cabin / lake owner) with the lake name. The monthly email itself is not automated yet.
- **Local preview:** with MLS_FIXTURE set the pages build without homes; NORTH_FIXTURE=<file> loads a saved copy of loadNorthLakes()'s result for layout checks.

## Sold homes for signed-in visitors (2026-11-07)

- **Why:** Repliers (2026-11-07) confirmed `permissions.displayPublic` on sold listings is NOT the seller's choice: it turns "N" a couple of months after the sale (about 96% of older NorthstarMLS sales) and means "show only to signed-in visitors". The seller's choices are `displayInternetEntireListing` ("N": never show, also not in emails) and `displayAddressOnInternet` ("n": hide the address; lowercase on sold listings).
- **How:** soldChoices() in src/lib/sold.mjs. /api/sold checks the browser's sign-in session (`x-account` header, sent by soldHeaders() in src/scripts/sold-card.ts); signed-in answers include the sign-in-only sales and are never put in the shared CDN cache. Signed-out answers carry `signInFor` (how many on that page need sign-in) and the community pages and the home search's Sold view show "Sign in free with your email to see every sale."
- **Still public-only:** the Brainerd lake pages (built ahead of time for everyone) and the home estimate use only sales shown to everyone. Repliers is confirming whether the "N" values already reflect NorthstarMLS's Aug 21, 2026 change; if they say older sales may be public, drop `signInOnly`.
- **Check:** /api/sold?place=burnsville&why=1 gives counts only (shown, signInOnly, sellerSaidNo, tooOld, noOffice).

## New-construction development pages (2026-11-08)

- **Pages:** /new-construction (every development by city, linked in the Homes menu) and /new-construction/<city>/<development>, e.g. /new-construction/rosemount/artaine-at-amber-fields. Each city's /homes-for-sale/<city>/new-construction page links its developments.
- **Which:** src/data/developments.ts groups active listings by MLS subdivision (address.neighborhood, now kept in the feed as `subdivision`), folding plat phases ("3rd Addition", "Phase 2") into one name. A development needs 3+ homes for sale (lots/land not counted) with at least half built this year or last. Pages appear and disappear with the feed, every build.
- **Content:** answer line (count, price range, median, beds, sq ft), listings in the I AGREE block with MLS disclosures, FAQ (prices, kinds of homes, who's listing them, using your own agent with a builder), and a `new-construction` lead form (Follow Up Boss tags Buyer lead, New construction; the development name in "interest").

**2026-11-08:** sold homes now go back 3 years (MAX_MONTHS 36), the NorthstarMLS maximum; Repliers confirmed our feed has sold history back to 1992. The home search's "Sold within" adds "3 years"; the Brainerd lake pages show 3 years of monthly sales.

## Up-north lake regions (2026-11-08)

- src/data/north-lakes.json now holds `regions` (Brainerd Lakes MN; Polk County WI), each with its groups and lakes; scripts/build-north-lakes.py builds both (Wisconsin: DNR 24K Hydro "Lakes and Ponds" outlines by WBIC, acreage and maximum depth parsed from each DNR Lake Page, shoreline measured from the outline and labeled "measured").
- Pages: src/components/NorthLakePage.astro, rendered by one small page per region folder (src/pages/lake-homes/brainerd/, src/pages/lake-homes/polk-county-wi/). Polk County: /lake-homes/polk-county-wi, /balsam-lake (WBIC 2620600, 1,901 acres, 37 ft), /bone-lake (WBIC 2628100, 1,667 acres, 43 ft). Linked from /lake-homes and the Homes menu.
- Listings and sold cards now carry `state` (WI for Wisconsin homes in NorthstarMLS). To add a region (Hayward/Stone Lake/Lac Courte Oreilles once the Northwestern Wisconsin MLS is on Repliers): add it to REGIONS in the script, run it, and copy a region folder's page with the new slug.

## Builder pages (2026-11-08)

- /new-construction/builders/<builder> (Lennar, Pulte Homes, D.R. Horton, M/I Homes, Robert Thomas Homes, Gonyea Homes, David Weekley Homes, Youngfield Homes, Hanson Builders), listed under "By builder" on /new-construction. A builder's homes are the listings whose brokerage is its own sales company (src/data/builders.ts: add a row with the brokerage name's start to add a builder); page needs 3+ homes for sale. Each page says we're independent and not affiliated with the builder. Open SEO search volume (Nov 2026): Robert Thomas Homes 2,400, Hanson Builders 1,900, Lennar MN ~1,700, Gonyea 590, Pulte MN ~530, D.R. Horton MN 260.


## Pages against the lead aggregators (2026-11-08)

From the Open SEO aggregator research (docs/aggregator-watch/2026-11.md; re-checked monthly by routine trig_01U2kn7VDsCXvo1smSv7Vc4k):
- /selling/cost-to-sell-a-house-in-minnesota, /selling/cash-offer-vs-listing (seller-guide lead form) and /selling/listing-status-meanings (buyer-guide form): src/data/sellguides.ts, rendered by src/pages/selling/[slug].astro.
- /downsizing/selling-a-house-in-probate-minnesota (in src/data/downsizing.ts; Minn. Stat. 524.3-715 and 524.3-801, MN Judicial Branch).
- /cost-of-living-minnesota: costs only (no incomes, fair housing): Census ACS, MAAR sale prices, Freddie Mac rate, MN Revenue 2026 income tax brackets and 6.875% sales tax. Re-check the tax brackets each January.
- /calculators/mortgage-payoff (calc-payoff lead form; Ramsey-style "own your home sooner").
- /ramsey retitled "Dave Ramsey Realtor in the Twin Cities: RamseyTrusted (ELP)"; RamseyTrusted is Ramsey's current name for the ELP program.

## Veterans guide, buyer guides under /buying, duplexes and mid-century (2026-11-08)

- Buyer guides now live at /buying/<slug> (src/pages/buying/[slug].astro); seller guides stay at /selling/<slug>. Both draw src/components/SGuidePage.astro from src/data/sellguides.ts (the lead decides the folder). /selling/listing-status-meanings forwards to /buying/listing-status-meanings.
- /buying/veterans-and-military-home-buyers-minnesota: "va realtor" 720/mo, "veteran realtor" and "military realtor" 170 each. Sources: VA.gov purchase loans, MN Revenue Disabled Veterans' Market Value Exclusion ($150,000 at 70%+, $300,000 at 100% total and permanent), USAA Agent Connection page (credit capped at $9,500 per transaction). Re-check the exclusion amounts each January.
- /duplexes-for-sale-mn (all multi-family listings; duplex/triplex/fourplex read from the description) and /mid-century-modern-homes-for-sale (listings whose description says mid-century or MCM; noindex under 3 homes). Both use src/components/FeedTopicPage.astro and a community-alert lead form.
- /historic-homes-for-sale: homes built before 1940, by city and style (from the description); same component and form.

## What's nearby on listing pages (2026-11-08)

Our own version of Local Logic-style neighborhood info, free and fair-housing safe (places only: no schools, places of worship, demographics or crime).
- Data: `python3 -m pip install duckdb && python3 scripts/build-nearby-places.py` writes src/data/places.json (about 1 MB) from Overture Maps places (latest release on Overture's public S3 bucket) and Metro Transit GTFS stops. Re-run every 3 months and commit the file. Overpass/Geofabrik (OpenStreetMap) were unreachable from the build container, so Overture is the source.
- Grocery, park, library and gym names are filtered (Overture files food makers, nonprofits and private collections under those) and duplicates within 150 m merged; confidence 0.8+.
- src/lib/nearby.mjs: nearest place of each kind and counts within 0.6 mi straight-line (about a 15-minute walk); "everyday walkability" score: grocery 25, restaurants 15, parks 15, transit 15, coffee 10, pharmacy 10, library 5, gym 5. Transit row shown only within 3 miles.
- src/components/NearbyPlaces.astro on /homes/<slug> (not shown when the seller hides the address). Transit includes MVTA (srv.mvta.com GTFS) as well as Metro Transit; stops within about 30 m are merged. `--transit-only` refreshes just the stops. Quarterly refresh reminder: a routine in the Claude session (1st of Feb, May, Aug, Nov).

## Lake pages: recently sold (2026-11-08)

- /api/sold takes place=lake:<slug>: sales in the lake's 200 m shoreline zone (src/data/geo/lake-shores.json) that the MLS marks lakefront, last 12 months on the lake pages (SoldHomes months={12}). Same sold rules and sign-in gate as community pages.
- Footer Company column links to joinhhg.com ("Join our team: agent careers"), alongside the top-bar and mobile-menu links.

## Catching errors visitors hit (2026-11-08)

- Base.astro inline script: browser errors on our own scripts go to /api/client-error (netlify/functions/client-error.mjs, Netlify Blobs "client-errors"): message, page path, browser family, screen width; nothing personal; at most 5 per page view; bots ignored. GET /api/client-error = last 7 days grouped.
- A page left open across a deploy asks for script files that no longer exist: it reloads itself once (per 10 minutes) instead of half-working.
- Home search map: no WebGL, or the base map not loaded in 20 s, shows "The map didn't load" with a Reload button (list keeps working) and reports it.
- global.css: [hidden] always hides (an empty red address box showed on the search page because its class set display: grid).
- Daily site check (smoke.cjs) now: near-me map on a 2000-px desktop and a phone (map draws, zoom buttons, no empty boxes), and the visitor-error summary (FAIL over 20 in 7 days).

## Lake sales snapshot (2026-11-08)

- src/lib/lake-sales.mjs (once per build, cached in .cache/lake-sales.json): sold homes in the last 24 complete months inside the lakes' 200 m shoreline zones, 25 lakes per Repliers request; kept if marked lakefront, not land, not "Advertising: No". Per lake: homes sold and median (3+ sales) for the last 12 complete months and the 12 before. Counts and medians only.
- Lake pages: "<Lake> home sales, last 12 months" section and FAQ "What do homes on <Lake> sell for?". /lake-homes: "Most active lakes" table (top 20 with 3+ sales) and FAQ.
- Local layout check: LAKE_SALES_FIXTURE=<json> (the fixture is made-up numbers; never commit it).
- Backup map (2026-11-08): browsers without WebGL (Jason's PC, reported by the error log) get src/scripts/search-map-flat.ts: Leaflet + OpenStreetMap standard tiles (attribution shown; fallback-only use stays within the OSM tile policy), same pins, hover price, pop-up card (src/scripts/map-card.ts), place outline, map-area search. Also used if the main map's base map doesn't load in 20 s. Logged as kind "map-flat" (not counted as an error). Daily check runs the search with WebGL off.
- Repliers "map" fix (2026-11-08): several rings in one map are read as ONE shape with holes. Lake sales now ask one lake at a time (443 requests, kept in .cache-keep/ by netlify-plugin-cache, refreshed weekly or when the month changes). Saved-search alerts for places in pieces (13 cities, e.g. Elko New Market, Hastings, Victoria) and multi-part lakes now send the convex shape around all pieces (src/lib/hull.mjs); before, only the first piece was searched.
- Use my current location (2026-11-08): the home page opens /home-search?near=1&view=map at once and the search page asks for the location ("Finding homes near you…"), so the page and map load while the browser finds the spot; then it searches 3 miles around it and the heading says "Homes for sale near you". Before, nothing visible happened until the browser answered. Daily check clicks it (must open in under 3 s).

## Keeping the site from breaking (2026-11-08)

See CLAUDE.md. Before a push: scripts/site-check/preflight.sh (build with fake sample homes from make-fixture.mjs, launch checks, local site check via serve-dist.mjs). After: after-deploy.sh (revert on failure). GitHub Actions: Site check (Chrome, WebKit/Safari, Firefox; daily + every push), Weekly crawl (crawl.cjs: every button and link on ~54 pages), Services check hourly (services.mjs). Failed runs email the repo owner; the daily routine reads them and notifies Jason. First crawl (Nov 8): 54 pages, 340 buttons, 3,418 links; no broken buttons; outside links that answer HEAD with 404 (MAAR, FBI CDE) are checked with GET.
- Nov 8, 2026: Jason's PC Chrome had WebGL disabled ("GL_VENDOR = Disabled ... BindToCurrentSequence failed", seen in /api/client-error). Cause: a Chrome update waiting to install; installing it brought the main map back. First things to suggest when a visitor reports the flat map: install the pending Chrome update / fully quit and reopen Chrome, then chrome://gpu.

## TCPA check (2026-11-09)

scripts/site-check/tcpa.cjs: lead logic (consent only with the box checked and a 10-digit phone; record keeps words, version, time, page, IP), every phone form on ~46 pages (unchecked, optional, 12px+, above submit, exact wording, SMS Terms and Privacy links), a real send with and without the box (intercepted), and the SMS Terms and Privacy pages. Runs in preflight, monthly in GitHub Actions (.github/workflows/tcpa.yml, 2nd of the month) and in a monthly routine that also watches for TCPA/FCC/Minnesota rule changes. First run: 94 forms on 46 pages; only /account lacked the box, now added.

## Repliers email templates (2026-11-09)

All five Repliers templates in our brand: the three alert emails from Nov 4-5 (unchanged; Rule 12.3(f) means no beds/baths/sqft/neighbourhood on other brokerages' homes) and the two message emails (Repliers' layout, our colors and logo). scripts/email-templates/build.mjs checks every Repliers tag is kept (allowed gaps: the Rule 12.3(f) fields and the hard-coded logo, team name and office address) and writes previews to email-templates/preview/. Download links: /files/email-templates/ (zip of all five). alerts.huerkamphomes.com has Repliers' MX (SparkPost) since Nov 5. Still needed from Repliers: the tag for the listing brokerage name (the 'Listing courtesy of' line; alerts must not go live without it) and switching our account to these templates.

## Walkability by community and neighborhood (2026-11-09)

scripts/build-walkability.mjs -> src/data/walkability.json: a point every quarter mile across each community and Minneapolis/Saint Paul neighborhood boundary (parks and water included), the everyday walkability score at each (same rule as the listing pages, src/lib/nearby.mjs walkAt), averaged; share of the area within 0.6 mi of a grocery store, park, transit stop; places inside the boundary. Shown by src/components/AreaWalk.astro on community and neighborhood pages (plus an 'Is X walkable?' FAQ) and ranked on /walkability (menu: Most walkable places). Places only, no people. Rebuilt in the quarterly nearby-places routine. First run: top suburbs Osseo 89, Spring Lake Park 83, Hilltop 81, Richfield 78, Hopkins 76; Minneapolis 75, Saint Paul 66, Lakeville 23.

## Diners, Drive-Ins and Dives (2026-11-09)

- `/diners-drive-ins-and-dives-minnesota`: every Twin Cities restaurant featured on Food Network's show (40), open
  (27), closed (12) or not confirmed (Bayport BBQ), with community, neighborhood and "homes within a mile" links.
  Searches: "diners drive ins and dives minneapolis" and "... minnesota" ~880/month each, difficulty 0–1.
- Every home's "What's nearby" names the closest open spot; every community page has a FAQ (the open spots in it, or
  the closest one to its center).
- Data: `src/data/ddd.json` from `scripts/build-ddd.py` (list and air months from Flavortown USA's episode guide; open
  or closed from Overture Maps and local news, with notes). Re-check statuses with the quarterly places refresh.
- Trademark care (Jason, Nov 9): the show's name only to say which restaurants appeared on it; plain text, no logo,
  styling, host name or likeness, no "Triple D"/"Flavortown" in our own words; the trademark notice and "not affiliated
  with, sponsored or endorsed by" line on the page; facts only, no copied descriptions or photos.

## Getting around: MSP Airport and sports venues on every home (2026-11-09)

- Every home's What's nearby has "Getting around": straight-line miles to MSP Terminal 1 (linking the airport drive
  times by community, /commute/msp-airport) and to the seven major venues, nearest first: U.S. Bank Stadium (Vikings),
  Target Field (Twins), Target Center (Timberwolves and Lynx), Grand Casino Arena (Wild; Xcel Energy Center until
  Sept. 3, 2025), Allianz Field (Minnesota United), CHS Field (St. Paul Saints), Huntington Bank Stadium (Gophers
  football). Points: src/data/landmarks.ts (Overture Maps). Community pages already give drive minutes to MSP.
- Fair housing fix the same day: src/lib/nearby.mjs drops places of worship and religious centers that the map data
  files under gyms, coffee or restaurants (a mosque had shown as a home's nearest gym). Bus stop names are kept.

## One job per page: listings vs. town guides (2026-11-09)

Each town had two pages chasing "<town> homes for sale". Now `/homes-for-sale/<town>` owns that search ("<Town>, MN
Homes for Sale (N)"), and `/communities/<town>` is the "Living in <Town>, MN" guide whose hero button links to the
listings. Details in docs/ai-optimization.md.

## Team closing records (2026-11-10)

- `src/data/team-closings.json`: per-city totals from the team's transaction spreadsheet (Jason, Nov 10, 2026), used
  by /real-estate-agents, the home page record card and the Sell page strip. Only aggregates are kept: no addresses,
  clients, commissions or agent names. Refresh from a new export every few months.
- Jason's decision (2026-11-10): **no per-agent sales counts on agent pages** (or anywhere else on the site).

## Open house sign-in (Jlopo, 2026-11-13)

- **What:** a tablet sign-in page for each of the team's own listings, `/open-house/<mls>` (src/pages/open-house/[mls].astro).
  The host sets it up in Lead Tracker (Jlopo → Open house sign-in), which reads `/feeds/team-listings.json` (team
  listings plus agents and their page slugs) and gives a link and QR code with `?host=<slug>`.
- **Lead:** form `open-house` in src/lib/lead.mjs: Follow Up Boss event "Visited Open House", assigned to the host, tags
  "Open house", "Open house: <address>", "Open house host: <name>", "Buyer lead" (or "Has an agent" when they say they
  have one) and "Seller lead" for "Yes"/"Maybe" to having a home to sell. Name, email and phone required; the usual
  unchecked call/text box.
- **Shared tablet (Base `kiosk`):** no site menus, no Google Analytics or Meta Pixel, and after each sign-in the page
  clears what the site remembers about a visitor (the `hhg-` keys) and reloads for the next one. noindex.
- **Team listings only** (src/data/team-listings.ts, the same test as the Meta catalog feed). Site check step "Open house sign-in".

## Printable flyers (Jlopo, 2026-11-13)

- `/flyers/listing/<mls>`: one letter-size page for each team listing (photos, price, facts, ~520 characters of the
  description (~520 characters), a QR code to the home's page, MLS number and "Listing courtesy of"). Team listings only.
- `/flyers/market/<city>` (and `/flyers/market/twin-cities`): the newest Minneapolis Area REALTORS® Local Market Update
  numbers, each against a year earlier, with the source line; small cities show 12-month figures. QR code to /market/<city>.
- Both: `?agent=<slug>` puts that agent's name, photo, phone and email on it (src/components/FlyerAgent.astro), Base
  `kiosk` (no menus, no analytics), noindex, a "Print or save as PDF" button; each fits one printed page.
- Lead Tracker's Jlopo → Flyers lists them from `/feeds/team-listings.json` (homes[].flyer, markets[]).

## Buyer presentation (Jlopo, 2026-11-13)

- `/presentations/buyer?agent=<slug>&for=<buyer's name>`: seven landscape slides (cover, the team's record with
  sources, four steps, what we do, the Twin Cities market this month, three verbatim buyer reviews from Google, next
  steps with a QR code to the map search and the agent block). One slide per printed page (letter, landscape).
- Same figures and sources as the home page's "Numbers you can check"; reviews filtered to complete 5-star Google
  reviews that mention buying. Base `kiosk`, noindex. Lead Tracker: Jlopo → Flyers and presentations.

## Seller signals (Jlopo "likely sellers", 2026-11-14)

- Known visitors only (hhg-fav-me), same switch-off rules as the activity feed (/cookies, GPC), src/scripts/hot.ts:
  a sold-price search on the map search is sent as form `activity-sold` (instead of `activity-search`), and reading a
  selling page (/sell, /home-estimate, /when-to-sell, /market…, the net proceeds calculator, /selling/…, /cash-offer,
  /downsizing, /expired-listing, /for-sale-by-owner) as `activity-seller`, once per page per day.
- Lead Tracker's Jlopo → Likely sellers ranks leads by these plus every Seller Inquiry. Anonymous visitors are never
  identified. /cookies says so. Site check step "Known visitor: seller signals".

## Google Maps (local pack) check, 2026-11-16 (Open SEO)

- Profile: Huerkamp Home Group, Real estate agency (+ agent, consultant), 5.0 stars from 830 reviews, 1,320 photos, claimed, open 24 hours.
- Maps rank for "realtor" on a 5x5 grid, 7 km apart, centered on Lakeville: #1 around Burnsville and Savage; #4-7 in Eagan, Apple Valley and central Lakeville; #11-18 around Farmington, Rosemount and south Lakeville; not in the top 20 in Bloomington, Edina, Shakopee and the east metro (14 of 25 points found, average #8.2). The office building has 20+ Keller Williams agent profiles; ours ranks first among them near the office.
- Website: the RealEstateAgent schema (src/data/schema.ts) now carries the profile's map point and 24-hour hours.
- For Jason in the Google Business Profile (business.google.com): (1) phone: make (612) 502-7653 the primary number to match the website, keep (612) 843-9620 as an additional number; (2) the "contact" link still points to huerkamphomegroup.com/contact-us: change it to https://www.huerkamphomes.com/contact; (3) description says "780+ Google reviews": now 830; (4) service areas: add Lakeville, Apple Valley, Eagan, Savage, Prior Lake, Rosemount, Farmington, Bloomington, Edina, Shakopee (up to 20); (5) post weekly (a new listing, an open house, a market update or a new video) and add products/services (Buying, Selling, Home valuation, Lake homes, New construction); (6) when asking for reviews, ask clients to mention the town they bought or sold in (never script the wording).
