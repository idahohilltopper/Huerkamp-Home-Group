// Luxury section (/luxury, Jason, Nov 30, 2026: "I want to attract more luxury clients"). Shared by the hub, the market
// report and the area guides. Every figure is computed from NorthstarMLS data (src/lib/luxury-sales.mjs for $1M+ sales,
// the listings feed for homes for sale now) or from the team's facts Jason confirmed (TEAM_LUXURY below).
import { communities, type Community } from './areas';
import { listingsData, median, homesHref, type Listing } from './listings';
import { loadLuxurySales, LUXURY_MIN } from '../lib/luxury-sales.mjs';
import { lakesTouching, lakeHref } from './lakes';
import { minutes } from './commute';

/** Jason, Nov 30, 2026 (confirmed): the team's luxury record. No top sale, at his request. */
export const TEAM_LUXURY = 'sold 40+ homes over $1 million since 2020';
/** Luxury leads go to Colin and Brooke (Jason, Nov 30, 2026); see LUXURY_AGENTS in src/lib/lead.mjs. */
export const LUXURY_AGENT_SLUGS = ['colin-manson', 'brooke-huerkamp'];

/** Area guides: every Twin Cities town with real $1M+ activity, by the MLS address city (NorthstarMLS, the 12 months to
 *  Oct 2026 and the 12 before). The first 20 (Nov 30, 2026) had the most $1M+ sales; Jason, Dec 9, 2026 ("every high-end
 *  city in the entire Twin Cities") added every town with 8+ $1M+ sales in the latest 12 months, 10+ in the year before,
 *  or 5+ at a median $1M+ sale price of $1.5M or more. A guide stays out of Google while its town has too little to say
 *  (indexable in the page). Towns whose homes carry a neighboring town's mailing address (Deephaven, Woodland,
 *  Minnetonka Beach, Tonka Bay) are counted by their town boundary on their own guides (Dec 10, 2026); the mailing-
 *  address towns (Wayzata, Excelsior) still count those homes too, the way the MLS records them. */
export const AREA_SLUGS = ['edina', 'minneapolis', 'wayzata', 'plymouth', 'excelsior', 'eden-prairie', 'prior-lake', 'saint-paul',
  'minnetonka', 'medina', 'chanhassen', 'orono', 'stillwater', 'mound', 'maple-grove', 'north-oaks', 'lakeville', 'lake-elmo',
  'minnetrista', 'woodbury',
  // Added Dec 9, 2026 (in order of $1M+ sales, 12 months to Oct 2026)
  'victoria', 'chaska', 'shoreview', 'ham-lake', 'shorewood', 'golden-valley', 'forest-lake', 'st-louis-park',
  'inver-grove-heights', 'corcoran', 'hopkins', 'white-bear-lake', 'eagan', 'andover', 'bloomington', 'mendota-heights',
  'afton', 'shakopee', 'sunfish-lake', 'long-lake', 'roseville', 'greenwood', 'blaine', 'mahtomedi', 'spring-park', 'waconia',
  'hastings', 'independence', 'grant', 'arden-hills',
  // Added Dec 10, 2026: Lake Minnetonka towns whose homes carry a Wayzata or Excelsior mailing address, counted by the
  // town boundary instead (MAP_TOWNS in src/lib/luxury-sales.mjs), and Dellwood ("dellwood mn homes for sale" 320
  // searches a month, Open SEO).
  'deephaven', 'woodland', 'tonka-bay', 'minnetonka-beach', 'dellwood'];

export const luxuryHref = (slug = '') => `/luxury${slug ? `/${slug}` : ''}`;
export const community = (slug: string) => communities.find((c) => c.slug === slug) as Community;

export const luxury = (async () => {
  const [sales, data] = await Promise.all([loadLuxurySales(), listingsData]);
  const forSale = data.mode === 'off' ? [] : data.listings.filter((l) => l.price >= LUXURY_MIN);
  return { sales: sales as any, forSale, at: data.at, preview: data.preview, collections: data.collections };
})();

const pct = (a: number | null, b: number | null) => (a && b ? Math.round((1000 * (a - b)) / b) / 10 : null);
export const change = (a: number | null, b: number | null) => {
  const p = pct(a, b);
  return p == null ? '' : p === 0 ? 'unchanged' : `${p > 0 ? 'up' : 'down'} ${Math.abs(p)}%`;
};

/** Everything an area guide shows for one town. */
export function area(slug: string, L: Awaited<typeof luxury>) {
  const c = community(slug);
  // Sales by mailing city, or by town boundary for the towns without a mailing city of their own (byMap).
  const byMap = !L.sales?.cities?.[slug] && !!L.sales?.towns?.[slug];
  const s = L.sales?.cities?.[slug] ?? L.sales?.towns?.[slug] ?? null;
  const homes: Listing[] = L.forSale.filter((l) => l.community === slug).sort((a, b) => b.price - a.price);
  const lux = L.collections.find((k) => k.path === `${slug}/luxury-homes`);
  const lakes = lakesTouching(slug).filter((l) => l.acres >= 50).sort((a, b) => b.acres - a.acres).slice(0, 6);
  const lakefront = homes.filter((l) => l.lakefront).length;
  return {
    c, s, byMap, homes, lakes, lakefront,
    listMedian: median(homes.map((l) => l.price)),
    homesHref: lux ? homesHref(lux.path) : homesHref(slug),
    lakeHref,
    drive: { mpls: minutes(c, 'downtownMinneapolis'), stp: minutes(c, 'downtownSaintPaul'), msp: minutes(c, 'mspAirport') },
  };
}

/** Exact dollars (the listings helper shortens round numbers to "$1.35 million"). */
export const money = (n: number | null | undefined) => (n == null ? '—' : `$${Math.round(n).toLocaleString('en-US')}`);
