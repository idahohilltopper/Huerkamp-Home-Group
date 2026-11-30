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

/** Area guides: the towns with the most $1M+ sales in the Twin Cities (NorthstarMLS, 12 months to Oct 2026), by the
 *  MLS address city. A guide is kept out of Google when its town has too little to say (see indexable). */
export const AREA_SLUGS = ['edina', 'minneapolis', 'wayzata', 'plymouth', 'excelsior', 'eden-prairie', 'prior-lake', 'saint-paul',
  'minnetonka', 'medina', 'chanhassen', 'orono', 'stillwater', 'mound', 'maple-grove', 'north-oaks', 'lakeville', 'lake-elmo',
  'minnetrista', 'woodbury'];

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
  const s = L.sales?.cities?.[slug] ?? null;
  const homes: Listing[] = L.forSale.filter((l) => l.community === slug).sort((a, b) => b.price - a.price);
  const lux = L.collections.find((k) => k.path === `${slug}/luxury-homes`);
  const lakes = lakesTouching(slug).filter((l) => l.acres >= 50).sort((a, b) => b.acres - a.acres).slice(0, 6);
  const lakefront = homes.filter((l) => l.lakefront).length;
  return {
    c, s, homes, lakes, lakefront,
    listMedian: median(homes.map((l) => l.price)),
    homesHref: lux ? homesHref(lux.path) : homesHref(slug),
    lakeHref,
    drive: { mpls: minutes(c, 'downtownMinneapolis'), stp: minutes(c, 'downtownSaintPaul'), msp: minutes(c, 'mspAirport') },
  };
}

/** Exact dollars (the listings helper shortens round numbers to "$1.35 million"). */
export const money = (n: number | null | undefined) => (n == null ? '—' : `$${Math.round(n).toLocaleString('en-US')}`);
