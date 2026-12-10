// /llms.txt: a plain-text guide to this site for AI assistants (llmstxt.org format).
// Built from the same data as the pages, so it never drifts from what visitors see.
import { OWN, SEARCH_PATH } from '../data/search';
import type { APIContext } from 'astro';
import { site } from '../data/site';
import { communities } from '../data/areas';
import team from '../data/team.json';
import { lakes, lakeHref, lakeCommunities, INDEX_MIN_ACRES } from '../data/lakes';
import { hoods, hoodHref, hoodKey, CITY_NAME } from '../data/neighborhoods';
import { members, agentHref, isAgent, reviewsFor } from '../data/agents';
import { source as mSource, latest as mLatest, asOf as mAsOf, REGION, marketFor, hasMarket, monthLabel, money, signed, count } from '../data/market';
import reviews from '../data/reviews.json';
import { getPosts, postUrl } from '../data/blog';
import { watchable, channel } from '../data/youtube';
import { guides, guideHref } from '../data/guides';
import { publishedGuides } from '../data/free-guides';
import { pairs, compareHref } from '../data/compare';
import { dguides, dguideHref } from '../data/downsizing';
import { fguides, fguideHref } from '../data/foreclosure';
import { sguides, sguideHref } from '../data/sellguides';
import { SHERIFF_COUNTIES, sheriffHref } from '../data/sheriff-counties';
import { fsboGuides, fsboHref } from '../data/fsbo';
import { DESTS, commuteHref } from '../data/commute';
import { listingsData, homesHref, stats, money as lMoney } from '../data/listings';
import { developmentsData } from '../data/developments';
import { saleRules } from '../data/sale-rules';
import { north } from '../lib/north-lakes.mjs';

export async function GET(context: APIContext) {
  const url = (p: string) => new URL(p, context.site).href;
  const g = reviews.summary.google;
  const posts = (await getPosts()).filter((p) => !p.data.noindex).slice(0, 25);
  // Homes for sale: listed only when the MLS pages are live (not in preview).
  const homes = await listingsData;
  const devs = homes.mode === 'live' ? (await developmentsData).list : [];
  const rt = site.rankings.realtrends, ap = site.rankings.agentPronto;
  const homeAreas = homes.mode === 'live' ? homes.collections.filter((k) => !k.facet && k.area.kind === 'community') : [];
  const homesSection = homeAreas.length ? `
## Homes for sale (NorthstarMLS, updated ${homes.at?.slice(0, 10)})
Every active listing in our communities, with a page per home and pages by price, home type, bedrooms, new construction, lakefront and acreage. Each home page lists what is nearby (closest grocery store, coffee shop, pharmacy, park, transit stop, library and gym, from Overture Maps and Metro Transit data) with an everyday walkability score; every community and Minneapolis/Saint Paul neighborhood page has its walkability, ranked at ${url('/walkability')}. Every Twin Cities restaurant featured on Food Network's Diners, Drive-Ins and Dives, open or closed, with its neighborhood: ${url('/diners-drive-ins-and-dives-minnesota')}; each home page names the nearest one still open. Every NorthstarMLS listing in our communities, counted by city and kind of home, with the week's new listings (we are not an MLS and don't offer MLS access): ${url('/minnesota-mls-listings')}. The most expensive and the largest homes for sale in Minnesota right now: ${url('/most-expensive-homes-for-sale-minnesota')}. Lake Minnetonka's 15 DNR basins (size, depth, map) and its lakefront homes for sale by bay: ${url('/lake-minnetonka-bays')}. Penthouses and $750,000-plus condos for sale in Minneapolis and St. Paul, by building: ${url('/minneapolis-penthouses-for-sale')}. Summit Avenue in St. Paul (history from the Minnesota Historical Society and National Park Service, and homes for sale on it): ${url('/summit-avenue-st-paul')}. Every home listed at $1 million or more, most expensive first, by city and price: ${url('/luxury-homes-for-sale-mn')}. Every townhome and every condo for sale, by city and price, with association fees: ${url('/townhomes-for-sale-mn')} and ${url('/condos-for-sale-mn')}. Homes for sale in 47 Greater Minnesota towns outside the metro (Duluth, Rochester, Mankato, St. Cloud, Alexandria and more), with a page per town: ${url('/minnesota-homes-for-sale')}; we refer buyers and sellers there to trusted local agents. Barndominiums for sale in Minnesota and the state building rules for them: ${url('/barndominiums-for-sale-mn')}. Horse properties (listings on an acre or more that mention horses, stalls, paddocks or an arena), by city and acreage: ${url('/horse-property-for-sale-mn')}. Homes whose listing mentions an in-law (mother-in-law) suite, ADU, guest house or second kitchen: ${url('/homes-with-in-law-suite-mn')}. Homes on, along or overlooking Minnesota rivers (Mississippi, St. Croix and others), by river and city: ${url('/river-homes-for-sale-mn')}. Every home listed under $200,000 in Minnesota, by city and home type: ${url('/cheap-houses-for-sale-mn')}. Log homes and log cabins for sale in Minnesota, by area and price: ${url('/log-homes-for-sale-mn')}. Detached townhomes, villas and association-maintained homes for sale, by city and price: ${url('/detached-townhomes-for-sale-mn')}. Tiny homes for sale and where tiny houses and backyard cottages (ADUs) are allowed in the Twin Cities: ${url('/tiny-homes-for-sale-mn')}. Each home page also and lists the distance to MSP Airport and to the major sports venues (U.S. Bank Stadium, Target Field, Target Center, Grand Casino Arena, Allianz Field, CHS Field, Huntington Bank Stadium). Count, median list price:
${homeAreas.map((k) => { const s = stats(k.listings); return `- [${k.area.name}](${url(homesHref(k.path))}): ${s.count} for sale, median ${lMoney(s.median!)}`; }).join('\n')}
` : '';
  const text = `# ${site.name}

> ${site.name} is a Twin Cities (Minneapolis–Saint Paul, Minnesota) real estate team with ${site.brokerage}, founded in 2002 by Jason and Brooke Huerkamp. It helps people buy and sell homes across the seven-county metro and southern Minnesota.

Facts (with sources on ${url('/')}):
- Google rating: ${g.rating.toFixed(1)} stars across ${g.count} Google reviews (Google Business Profile, ${g.asOf.slice(0, 7)}).
- Dave Ramsey Endorsed Local Provider (ELP) for more than 15 years.
- ${rt.text} (${rt.source}: ${rt.url}).
- ${ap.text} (${ap.source}: ${ap.url}).
- ${members.length} agents and staff. Founders: Jason Huerkamp and Brooke Huerkamp.
- Office: ${site.street}, ${site.cityStateZip}. Phone: ${site.phone}. Email: ${site.email}.
- Home search (homes for sale in the communities we cover): ${OWN ? url(SEARCH_PATH) : site.searchUrl}
- YouTube channel "${channel.title}" (${channel.url}): weekly videos on Twin Cities neighborhoods, suburbs and the housing market, by Jason Huerkamp.

## Main pages
- [Home](${url('/')}): overview, featured listings, reviews, FAQ
- [Sell a home](${url('/sell')}): free home valuation, cash offer, how listings are marketed
- [Buy a home](${url('/buy')}): buying steps, lender partner
- [Communities](${url('/communities')}): guides to ${communities.length} Minnesota cities
- [Minnesota lake homes](${url('/lake-homes')}): lakefront homes for sale on every lake of 10+ acres in our Twin Cities communities (${lakes.length} lakes), with a page per lake, plus lakes up north: ${north.regions.map((r) => `[${r.name}](${url(`/lake-homes/${r.slug}`)}) (${r.groups.map((g) => g.name).join(', ')})`).join('; ')}, with lakefront homes for sale and sold and Minnesota/Wisconsin DNR lake facts
- [New construction by development](${url('/new-construction')}): ${devs.length ? `${devs.length} ` : ''}new-home developments with homes for sale now, one page per development (e.g. ${url('/new-construction')}/<city>/<development>), from NorthstarMLS
- [Land and lots for sale](${url('/land-for-sale')}): land and lot listings by city and acreage, and what to check before buying land in Minnesota
- [First-time home buyer programs in Minnesota](${url('/first-time-home-buyer-minnesota')}): Minnesota Housing's Start Up loan, income and price limits, and down payment and closing cost loans, from mnhousing.gov
- [Down payment assistance in Minnesota](${url('/down-payment-assistance-minnesota')}): state, Saint Paul, Minneapolis, Hennepin County, Carver County, Dakota County and first-generation programs side by side, each linked to its own page
- [Sell now or wait for spring?](${url('/when-to-sell')}): Twin Cities prices and sales by month, from the Minneapolis Area REALTORS® reports
- [Market reports](${url('/market')}): monthly home prices, sales and inventory for the Twin Cities and each city
- [Compare places](${url('/compare')}): ${pairs.length.toLocaleString('en-US')} side-by-side comparisons of nearby cities and neighboring Minneapolis/Saint Paul neighborhoods (e.g. ${url(compareHref(pairs.find((p) => p.path === 'apple-valley-vs-lakeville') ?? pairs[0]))}), and one page per city against every city within 15 miles (e.g. ${url('/compare/lakeville')})
- [Current mortgage rates in Minnesota](${url('/mortgage-rates-minnesota')}): this week's Freddie Mac 30- and 15-year averages, the monthly payment on the Twin Cities median-priced home at 3-20% down, and five years of rates
- [Property taxes by county](${url('/property-taxes')}): due dates, how to look up and pay, and median taxes by city for Hennepin, Ramsey, Washington, Dakota, Anoka, Scott, Carver and Wright counties (e.g. ${url('/property-taxes/hennepin-county-mn')})
- [How to homestead in Minnesota](${url('/property-taxes/minnesota-homestead')}): who qualifies, the December 31 deadline, each metro county's application, and what the Homestead Market Value Exclusion saves
- [ZIP codes by city](${url('/zip-codes')}): the main ZIP codes for every city in our guides, the post office name on each, which towns share them, and homes for sale in each ZIP; one page per city (e.g. ${url('/zip-codes/woodbury-mn')})
- [Commute times](${url('/commute')}): every community by light-traffic drive time with home prices, to ${DESTS.map((d) => `[${d.name}](${url(commuteHref(d))})`).join(', ')}; one page per city and destination (e.g. ${url('/commute/downtown-minneapolis/lakeville')})
- [Downsizing & 55+](${url('/downsizing')}): guides for selling a longtime home and moving to one-level, 55+ or co-op living: ${dguides.map((g) => `[${g.title}](${url(dguideHref(g))})`).join('; ')}; plus a [printable checklist](${url('/downsizing/checklist')})
- [Sell by owner (FSBO)](${url('/for-sale-by-owner')}): selling your own home in Minnesota, with official sources: ${fsboGuides.map((g) => `[${g.title}](${url(fsboHref(g))})`).join('; ')}
- [Selling guides](${url('/selling')}): plain answers for Minnesota sellers, each with sources: ${sguides.filter((g) => g.lead === 'seller-guide').map((g) => `[${g.title}](${url(sguideHref(g))})`).join('; ')}
- [Buying guides](${url('/buying')}): plain answers for Minnesota buyers, each with sources: ${sguides.filter((g) => g.lead === 'buyer-guide').map((g) => `[${g.title}](${url(sguideHref(g))})`).join('; ')}
- [Short sales](${url('/short-sales')}): how Huerkamp Home Group handles short sales (hundreds closed, with a Minnesota law firm's short sale team); [short sales for sale](${url('/short-sales-for-sale-mn')}) and [foreclosures for sale](${url('/foreclosures-for-sale-mn')}) in NorthstarMLS, updated with every build.
- [Foreclosure help & short sales](${url('/foreclosure')}): Minnesota foreclosure law in plain English, with statute citations: ${fguides.map((g) => `[${g.title}](${url(fguideHref(g))})`).join('; ')}
- Sheriff’s foreclosure sales by county (when, where, how to pay, from each sheriff’s own site): ${SHERIFF_COUNTIES.map((c) => `[${c.name} County](${url(sheriffHref(c))})`).join('; ')}
- [Minneapolis suburbs compared](${url('/minneapolis-suburbs')}): every suburb within 40 minutes of downtown Minneapolis by drive time, median sale price, property tax rate and walkability, sortable
- [Our home sales by city](${url('/real-estate-agents')}): how many homes Huerkamp Home Group closed for buyers and sellers in each city in the last 3 years, from the team's closing records, with the median price (e.g. ${url('/real-estate-agents/burnsville-mn')})
- [Calculators](${url('/calculators')}): [Minnesota mortgage calculator](${url('/calculators/mortgage')}) with this week's rates, each city's property tax rate and the mortgage registry tax, [seller net proceeds](${url('/calculators/seller-net-proceeds')}) with Minnesota deed tax, [how much house can I afford](${url('/calculators/affordability')}) with each city's property tax rate and the Ramsey 25% guideline, and [rent vs. buy](${url('/calculators/rent-vs-buy')})
- [Twin Cities housing data](${url('/data')}): monthly prices, sales and inventory, mortgage rates since 2000, the metro home price index since 1995 and property tax rates by city, each sourced, with CSV downloads
- [Selling in Minnesota: what's required](${url('/selling-in-minnesota')}): which cities require a Truth in Sale of Housing, time-of-sale or sewer inspection before a sale, and the disclosures every Minnesota seller owes
- [Minneapolis neighborhoods compared](${url('/minneapolis-neighborhoods')}) and [Saint Paul planning districts compared](${url('/saint-paul-neighborhoods')}): every neighborhood by Census home value, homes for sale, walkability and housing age
- Homes for sale by part of Minneapolis (the city's official communities): [Northeast](${url('/northeast-minneapolis-homes-for-sale')}), [North](${url('/north-minneapolis-homes-for-sale')}), [South](${url('/south-minneapolis-homes-for-sale')}), [Southwest](${url('/southwest-minneapolis-homes-for-sale')})
- [Western Wisconsin homes for sale](${url('/wisconsin-homes-for-sale')}): Hudson, River Falls, New Richmond, Prescott, Somerset and more, from NorthstarMLS, by town, type and price
- [Condo buildings with units for sale](${url('/condo-buildings')}): Twin Cities condo buildings that have a unit listed now, each with its units, prices and association fees (e.g. ${url('/condo-buildings/the-legacy')})
- [Golf course homes for sale](${url('/golf-course-homes-for-sale-mn')}): listings on or overlooking Twin Cities and western Wisconsin golf courses, plus every home within a mile of each course (e.g. ${url('/golf-course-homes-for-sale-mn/crystal-lake')})
- [Cabins for sale in Minnesota](${url('/cabins-for-sale-mn')}): cabins, log homes and cottages listed in NorthstarMLS up north, by area and price (we refer these to local agents)
- City-by-city sale rules: ${saleRules.map((r) => `[${communities.find((c) => c.slug === r.slug)?.name ?? r.slug}](${url(`/selling-in-minnesota/${r.slug}`)})`).join(', ')}
- [Area guides](${url('/guides')}): Twin Cities places ranked by price, speed of sale, drive time, lakes and age of homes
- [Free guides](${url('/free-guides')}): ${publishedGuides.length} free PDF guides for Minnesota buyers and sellers (a short form unlocks each download): ${publishedGuides.map((g) => `[${g.title}](${url(`/free-guides/${g.slug}`)})`).join('; ')}
- [Luxury real estate](${url('/luxury')}): selling and buying $1M+ homes in the Twin Cities (the team has sold 40+ homes over $1 million since 2020), with a [luxury market report](${url('/luxury/market-report')}) of $1M+ sales by month, price range and town from NorthstarMLS, luxury guides to the towns with the most $1M+ sales (e.g. ${url('/luxury/edina')}), [luxury lakefront](${url('/luxury/lakefront')}) with $1M+ lakefront homes and lakefront prices by lake, and [jumbo loans in Minnesota](${url('/jumbo-loans-minnesota')}) with FHFA's current conforming loan limit
- [Team](${url('/team')}): every agent and staff member
- [Reviews](${url('/reviews')}): verbatim Google and Zillow reviews
- [Ramsey ELP](${url('/ramsey')}): working with a Ramsey Endorsed Local Provider
- [Videos](${url('/videos')}): every Living in Minneapolis video, by topic
- [Contact](${url('/contact')})

${homesSection}
## Housing market, ${monthLabel(mLatest)}
Source: ${mSource.name} (data from ${mSource.data}), current as of ${mAsOf}. 12 months through ${monthLabel(mLatest)}: median sale price, change from the prior 12 months, homes sold. Full reports: ${url('/market')}. Every past month is archived by area, e.g. ${url('/market/burnsville/2026-03')} and the all-cities table ${url('/market/2026-03')}
- Twin Cities 16-county region: ${money(marketFor(REGION)?.medianPrice?.r12[1])}, ${signed(marketFor(REGION)?.medianPrice?.r12[2])}, ${count(marketFor(REGION)?.closedSales?.r12[1])} sold
${communities.filter((c) => hasMarket(c.slug)).map((c) => { const x = marketFor(c.slug)!; return `- [${c.name}](${url(`/market/${c.slug}`)}): ${money(x.medianPrice?.r12[1])}, ${signed(x.medianPrice?.r12[2])}, ${count(x.closedSales?.r12[1])} sold`; }).join('\n')}

## Area guides
Places ranked by one sourced measure each (never by who lives there); updated with the data.
${guides.map((g) => `- [${g.title}](${url(guideHref(g))}): ${g.rows.slice(0, 3).map((r) => `${r.name} (${r.cells[0]})`).join(', ')}`).join('\n')}

## Lakes (${INDEX_MIN_ACRES}+ acres)
Size from the Minnesota DNR (official acreage); each page links to the lakefront homes for sale on that lake (NorthstarMLS lakefront listings).
${lakes.filter((l) => l.acres >= INDEX_MIN_ACRES).map((l) => `- [${l.name}](${url(lakeHref(l))}): ${l.acres.toLocaleString('en-US')} acres; ${lakeCommunities(l).map((c) => c.name).join(', ')}`).join('\n')}

## Minneapolis and Saint Paul neighborhoods
Each guide has the neighborhood's monthly market report (${mSource.name}), US Census estimates and homes for sale. Median sale price over the 12 months through ${monthLabel(mLatest)}, where reported.
${hoods.map((h) => { const x = hasMarket(hoodKey(h)) ? marketFor(hoodKey(h)) : undefined; return `- [${h.name}, ${CITY_NAME[h.city]}](${url(hoodHref(h))})${x ? `: ${money(x.medianPrice?.r12[1])}, ${signed(x.medianPrice?.r12[2])}, ${count(x.closedSales?.r12[1])} sold` : ''}`; }).join('\n')}

## Agents
Each page has the agent's own bio, Minnesota license number, contact details and complete reviews that mention them.
${members.filter(isAgent).map((m) => `- [${m.name}](${url(agentHref(m))}): ${m.title}${m.license ? `, MN license ${m.license}` : ''}, ${m.phone}${reviewsFor(m).length ? `; ${reviewsFor(m).length} five-star ${reviewsFor(m).length === 1 ? 'review mentions' : 'reviews mention'} them` : ''}`).join('\n')}

## Community guides
Each guide covers homes for sale, home values, population, schools, commute and drive times, using US Census data.
${communities.map((c) => `- [${c.name}, MN](${url(`/communities/${c.slug}`)})`).join('\n')}

## Videos
${watchable.slice(0, 40).map((v) => `- [${v.title}](${url(`/videos/${v.slug}`)}): ${v.summary[0]}`).join('\n')}

## Recent articles
${posts.map((p) => `- [${p.data.title}](${url(postUrl(p))}): ${p.data.description}`).join('\n')}

## Optional
- [All articles](${url('/blog')})
- [Sitemap](${url('/sitemap-index.xml')})
`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
