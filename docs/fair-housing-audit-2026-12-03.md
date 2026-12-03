# Fair housing audit, December 3, 2026

Standard: `docs/fair-housing-review.md` (Jason's standing rule of Dec 2, 2026). Scope: every page source, blog post,
data file, free-guide PDF and email template in this repository, plus the Follow Up Boss message templates
(claude.ai/artifact/SqReuqNa7chjT9MSQN1wKi). A keyword scan found 1,251 matching lines in 328 files; each was read in
context. Most were not issues (for example "steps to buying a home", "spring is around the corner", event listings for a
kids' concert, "safe" about money or home repairs, code). The items below are the ones that tripped the check.

## Fixed (published Dec 3, 2026)

### Who a home or area is for

| Where | Original | Now | Why |
|---|---|---|---|
| Blog: 426 Dillon Ave N, Montrose (listing) | "two on the lower—ideal for families, remote work setups, or multigenerational living" | "two on the lower." | Says who the home is for |
| Blog: Saint Paul driving tour | "Minnesota History Center is great for kids and events" | "hosts exhibits and events" | Familial status |
| Blog: Twin Cities neighborhoods good/better/best | "(my kids loved it)" | removed | Implies a neighborhood suits families |
| Blog: Empty nester downsizing questions | "Some empty nesters find vibrant neighborhoods like South Minneapolis or St. Paul" | points to the community guides to compare amenities | Steers an age group toward neighborhoods |
| Blog: Weekend living in Rosemount | "kids laughing at the splash pad", "the kids can cool off", "Family morning", "many shows are family friendly", "suitable for older kids and teens", "relaxed stroll", "short stroll" | amenities named without who uses them | Familial status; distance phrasing |
| Blog: Excelsior Boulevard (St. Louis Park) | "the schedule most parents of small kids don't know about until year three of living here"; "if you have kids" | neutral schedule note | Describes who lives there |
| Blog: Mendota Heights summer calendar | "family-friendly"; "leave with kids" | "outdoor and free"; "head home" | Avoid "family-friendly" |
| Blog: Free summer activities (2025) | title "Free Family-Friendly Summer Activities…" | "Free Summer Activities…" (address unchanged) | Avoid "family-friendly" |
| Blog: Free Easter egg hunts | "family-friendly fun" / "adult event" | "a free egg hunt" / "evening event" | Familial status |
| Blog: Selling near a school (7 tips, challenging location) | told sellers to pitch "keep a closer eye on their kids" and that busy streets mean fewer break-ins | facts buyers can check; road access | Familial pitch; crime claim |
| Blog: Offer letter tips | advised mentioning "a young family who's just starting out" | keep the letter to price, terms and timing; leave out family, religion or background | Personal details in offer letters invite discrimination |
| Blog: Home improvements that hurt value | "young couples and empty nesters"; "buyers with families want their children to have their own rooms"; "families with children" | "if you only need one large bedroom"; "many buyers want a spare room"; "anyone with allergies" | Familial status, age |
| Blog: Spring and seasonal selling posts (4 posts) | "families with school-age kids", "when the kids are out of school", "their children will…", "Parents who buy in the spring" | "many buyers want to move before the school year starts" | Describes buyers by familial status |
| Blog: List at the beginning of the year | "usually growing families planning for the next school year" | "people planning a move before the next school year" | Familial status |
| Blog: Commute time | "those with a young family or are single parents… time with your children"; "marital problems" | time and cost of the commute for the household | Familial and marital status |
| Blog: Interest-only loans | "a young professional"; "Young professionals must…" | "confident… your income will increase"; "Anyone counting on a higher future income" | Age |
| Blog: Accessory dwelling units | "especially for young families" | removed | Familial status |
| Blog: First-time homeowner gifts | "especially for a young family who just moved in" | "anyone who just moved in" | Familial status |
| Blog: House-hunting tips | "as newlyweds or as a family" | "with someone else" | Marital and familial status |
| Blog: Single-family vs. condo | "many young professionals and newlywed couples" | removed | Age, marital status |
| Blog: Downsizing in Minnetonka | "For many empty nesters" | "For many people who are downsizing" | Age |
| Blog: Buying near highways | "a buyer with kids and/or pets, their safety…" | "If traffic hazards are a concern for your household" | Familial status, "safety" |
| Team page: agent bio (team.json) | "growing families in need of more space, and empty nesters" | "buyers who need more space, and homeowners looking to downsize" | Service described by familial status and age |

### Distance phrases

| Where | Original | Now |
|---|---|---|
| Blog: Where $750K buys (SW Minneapolis) | "steps from paths that lead to the water" | "in a neighborhood with paths that lead to the water" |
| Blog: Downtown Minneapolis tour | "Elliot Park is walking distance to U.S. Bank Stadium…" | "is near U.S. Bank Stadium…" |
| Blog: City vs. suburbs | "The city still wins on walking to a park" | "parks close to home" |
| Blog: Twin Cities map guide | "20-plus taprooms within walking distance" | "20-plus taprooms" |
| Blog: Living in Eden Prairie | "often within walking distance of home" | removed |
| Blog: Minneapolis megaprojects | "within walking distance of a station" | "If your home is near a station" |
| Blog: Twin Cities megaprojects | "more people walking to dinner" | "more people out at dinner" |
| Blog: Burnsville commuters | "drive, bike, or walk to a station" | "drive or bike ride to a station" |
| Blog: Waconia commute | "hoping to walk to a frequent bus stop" | "hoping for frequent local bus service" |
| Blog: Rosemount Speedway corner | "just blocks from Dodd and 145th" | "around Dodd and 145th" |
| Blog: Buying near a school | "within walking distance of a school" | "near a school" |
| Blog: Minneapolis condo market | "walk to dinner or a game" | "near restaurants and the stadiums" |
| Blog: Investors and cash offers | "a local owner down the street" | "a local owner in the neighborhood" |
| Blog: Rock Island Swing Bridge (Inver Grove Heights) | title "Why the Walk to…"; "people walking to the bridge"; "the walk from…" | "Why the Route to…"; "heading to the bridge"; "the route from…" (address unchanged) |
| Blog: Single-family vs. condo; highways | "within walking distance of…" (3 places) | "close to…" |
| Video notes: Minneapolis neighborhoods | "let you walk to almost everything" | "have the highest Walk Scores" |
| Free guide PDF: Selling a Lake Home | "a level walk to the water"; "Make the walk to the water easy" | "a level path to the water"; "Make the path to the water easy" (PDF rebuilt) |
| Video page: Edina's Best Park | "Restaurants and bars within walking distance." | "Restaurants and bars nearby." |

### "Safe" and neighborhood quality

| Where | Original | Now |
|---|---|---|
| Blog: First-home mistakes (millennials) | "the safety of the neighborhood"; "a safe and progressive area… a declining neighborhood" | commute and services; compare recent sale prices and days on market |
| Blog: 12 signs it's time to move | "neighborhood's quality is starting to decline… lost its former reputation… safe and secure neighborhood… bad neighborhoods" | concrete factors only (traffic, construction, noise, pollution) and recent sale prices |
| Blog: Wildfire-prone areas | "ensure the community is safe" | "check the area's wildfire risk" |
| Blog: Vacation home tips | "neighborhood safety" | removed |
| Video page: North vs East vs South vs West Minneapolis | "best area to live based on lifestyle, safety, and home prices" | "compared on lifestyle and home prices" |

### Schools and "exclusive" (video pages on the website)

| Video page | Original | Now |
|---|---|---|
| Top 7 Luxury Suburbs | "top schools, and exclusive communities" | "known for luxury homes" |
| Edina driving tour | "top schools, and unbeatable location" | "known for luxury homes" |
| Where Minnesota's Ultra-Wealthy Choose To Live | "most exclusive communities" | "luxury areas" |
| Credit River Ranch | "This exclusive community… paradise… sophistication" | "The community offers acreage lots." |
| Bridle Creek, Jordan | "family-friendly community… excellent schools"; keywords "Family-friendly neighborhoods", "Best schools in Jordan MN" | "The community offers new construction homes."; keywords removed |
| Highview Park, Shakopee | keywords "Family-friendly neighborhood", "New homes near schools" | removed |
| Lakeville new construction (17703 Embers Ave) | "perfect for families looking for space…" | removed |
| Caramore Crossing, Rosemount | "Perfect for families, professionals, and anyone…" | sentence removed |

### Public assistance and ad targeting

| Where | Original | Now | Why |
|---|---|---|---|
| Blog: Investing in Northfield rentals | "Affordable or voucher-oriented rentals"; "If you are considering voucher-backed leasing… a viable strategy" | states the law: landlords may not refuse to rent, set different terms or advertise a limitation because of status with regard to public assistance, which includes tenants receiving rental assistance (Minn. Stat. 363A.09; 363A.03, subd. 47); same written criteria for everyone; see an attorney | Status with regard to public assistance is protected in Minnesota |
| Home page and Sell page | "Precise demographic targeting" (marketing a seller's home) | "Online ads that reach active buyers" | Housing ads may not be targeted by protected characteristics |

## Hold for review (needs Jason or the broker)

1. **Ad targeting practice.** The home and Sell pages promised "precise demographic targeting." The wording is fixed, but
   the broker should confirm the ads the team runs for listings (Facebook/Instagram, Google, Ylopo) use the platforms'
   housing ad category, with no audience choices by age, gender, ZIP-code exclusions or interests that stand in for a
   protected class.
2. **Named 55+ communities.** Pages name specific communities as 55+ or age-restricted: Bellwether by Del Webb
   (Corcoran), Four Seasons, Bartz Crossing (Rosemount), Amira Corcoran, Becketwood and others, in
   `best-places-to-retire-twin-cities`, `corcoran-mn-growth`, `edina-mn-driving-tour`, `retiring-in-minneapolis-honest-guide`,
   `tips-for-empty-nesters-on-downsizing`, `downsizing-to-low-maintenance-living-in-minnetonka`, video notes batches 05,
   08, 15, 21 and 22, the /downsizing guides and the "Downsizing Made Simple" PDF. Under the rule, claims about
   age-restricted housing go to the broker: confirm each named community qualifies as housing for older persons, or
   change the wording to "the community advertises itself as 55+" with its own link. The general explanation of the
   law on /downsizing/55-plus-communities can stay.
3. **"Best places to retire in the Twin Cities" (blog).** Recommends places by age group (retirees). Keep, rewrite as
   "low-maintenance and one-level options" with the same facts, or unpublish. Jason's call.
4. **YouTube descriptions on YouTube itself.** The website copies were fixed (above), but the same wording is still in
   the descriptions on YouTube for those ten videos. They need editing in YouTube Studio (or Jason can ask Claude to do it
   through vidIQ). Also the new video title "Where Minnesota's Ultra-Wealthy Choose To Live" describes who lives where
   by wealth; consider a title about the places, such as "Minnesota's Most Expensive Neighborhoods."
5. **Walkability feature.** /walkability and the walkability box on community pages rank towns and neighborhoods with
   a walkability index, and 64 pages say "walkable". This describes streets and amenities, not people, and isn't on the
   rule's list, but it is close to the "walking distance" wording the rule avoids. Keep, rename (for example "Places
   within a mile" with verified distances) or remove. Jason's call.
6. **Blog category names.** Category pages are labeled "Parents", "Empty Nester", "Retiree" and "Military families".
   They group advice for readers in those situations rather than describing who a home is for, but they sort readers
   by familial status and age. Suggest renaming them to topics: "Downsizing", "Retirement planning", "School-year moves",
   "Military moves". Jason's call.

## Reviewed, no change

- Customer reviews (reviews.json), including "family-friendly events" and "made sure we felt safe": reviews are shown
  verbatim only.
- "5 questions your real estate agent cannot answer and why": an explanation of fair housing rules; it uses the flagged
  words to say agents can't use them.
- Advice addressed to the reader's own situation (for example "tips for empty nesters on downsizing", "a growing family
  may need a larger home", "if you have children, the school car line adds time"): service advice, not a description of
  who a home or area is for.
- Event listings that name a kids' concert, kids' DJ set or play area: factual event details.
- "Selling the family home" (Sell page, Downsizing Made Simple guide): describes the seller's own home.
- Data files: `community-details.json` and `neighborhoods.json` store Census fields for age, income, education and
  unemployment, but no page displays them (checked every page that reads these files). Consider deleting those fields
  so they can't be used by mistake.
- Follow Up Boss message templates: clean.
- Email templates (`email-templates/`): no matches.
- All 29 free-guide PDFs: clean except the general 55+ mention in "Downsizing Made Simple" (Hold item 2).
