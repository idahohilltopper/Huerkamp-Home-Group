// Twin Cities luxury sales snapshot for the luxury market report (/luxury/market-report) and the luxury area guides
// (Jason, Nov 30, 2026: "attract more luxury clients"). Downloaded once per site build:
//   - homes sold for $1,000,000 or more (NorthstarMLS via Repliers, status U / lastStatus Sld, minSoldPrice) inside the
//     Twin Cities box the sold search uses (TWIN_CITIES_BOX), over the last 24 complete months;
//   - kept when it isn't land and the seller didn't choose "Advertising: No" (soldChoices, the sold rules in sold.mjs);
//   - grouped by the sale's city (the MLS address city, matched to a community page when there is one).
// Only counts and medians of the sale price are kept (no addresses, no single sale prices, no list prices or days on
// market, which NorthstarMLS doesn't allow for sold listings); a median needs MIN_FOR_MEDIAN sales.
// About 40 requests (100 sales a page), so the result is kept between builds (.cache-keep/) for a week, or until a new
// month starts. Local previews: LUXURY_SALES_FIXTURE is a saved copy of the result.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { mlsMode, homeType, areaIndex, findArea } from './mls-feed.mjs';
import { repliers } from './repliers.mjs';
import { soldChoices, TWIN_CITIES_BOX } from './sold.mjs';
import cities from '../data/ylopo-cities.json' with { type: 'json' };

const root = pathToFileURL(`${process.cwd()}/`);
const CACHE = new URL('.cache-keep/luxury-sales.json', root);
const WEEK = 7 * 864e5;
export const LUXURY_MIN = 1_000_000;
export const MIN_FOR_MEDIAN = 3;
export const BANDS = [['$1M to $1.5M', 1e6, 1.5e6], ['$1.5M to $2M', 1.5e6, 2e6], ['$2M to $3M', 2e6, 3e6], ['$3M to $5M', 3e6, 5e6], ['$5M and up', 5e6, Infinity]];

const norm = (s) => String(s ?? '').toLowerCase().replace(/\bst\.?\s/g, 'saint ').replace(/[^a-z]+/g, ' ').trim();
/** MLS city name -> community slug (the postal city each community page searches). */
const SLUG = {};
for (const [slug, w] of Object.entries(cities.communities)) if (w.city && !SLUG[norm(w.city)]) SLUG[norm(w.city)] = slug;
export const citySlug = (name) => SLUG[norm(name)] ?? null;
/** Towns with no mailing city of their own (Deephaven, Woodland, Tonka Bay, Minnetonka Beach: their homes carry a
 *  Wayzata or Excelsior address). Their sales are counted by the town boundary the home sits in (src/data/geo/
 *  communities.geojson) instead (Jason, Dec 10, 2026: "more luxury"). */
export const MAP_TOWNS = Object.entries(cities.communities).filter(([, w]) => !w.city).map(([slug]) => slug);
let townIdx;
const townAt = (x, y) => {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  townIdx ??= areaIndex(JSON.parse(readFileSync(new URL('src/data/geo/communities.geojson', root), 'utf8')).features.filter((f) => MAP_TOWNS.includes(f.properties.slug)));
  return findArea(townIdx, x, y)[0] ?? null;
};

const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
export const stat = (prices) => ({ sold: prices.length, median: prices.length >= MIN_FOR_MEDIAN ? median(prices) : null });

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function ask(key, params, body) {
  let last = '';
  for (let i = 0; i < 6; i++) {
    if (i) await wait(1500 * 2 ** i);
    const r = await repliers(key, '/listings', params, body).catch((e) => ({ status: 0, data: null, error: String(e?.message ?? e) }));
    if (r.data) return r;
    last = `${r.status} ${String(r.error ?? '').slice(0, 120)}`;
    if (r.status && r.status !== 429 && r.status < 500) break;
  }
  throw new Error(`Repliers ${last}`);
}

/** The 24 complete months before this one: { months: ['2024-12', ...], now: [from, to), before: [from, to), labels }. */
export function windows(at = new Date()) {
  const d = (y, m) => new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10);
  // Closings reach the MLS days to weeks late, so until the 15th the month just ended is still filling in (Dec 1, 2026:
  // November showed 23 $1M+ sales and read as the "slowest month"). Until then, the window ends a month earlier.
  const y = at.getUTCFullYear(), m = at.getUTCMonth() - (at.getUTCDate() < 15 ? 1 : 0);
  const months = Array.from({ length: 24 }, (_, i) => new Date(Date.UTC(y, m - 24 + i, 1)).toISOString().slice(0, 7));
  const label = (yy, mm) => new Date(Date.UTC(yy, mm, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return { months, now: [d(y - 1, m), d(y, m)], before: [d(y - 2, m), d(y - 1, m)], through: label(y, m - 1), from: label(y - 1, m), beforeFrom: label(y - 2, m), beforeThrough: label(y - 1, m - 1) };
}

/** Summarize sales ({ price, date: 'YYYY-MM-DD', city }) into the snapshot (exported for tests). */
export function summarize(sales, w = windows()) {
  const span = (s) => (s.date >= w.now[0] && s.date < w.now[1] ? 'now' : s.date >= w.before[0] && s.date < w.before[1] ? 'before' : null);
  const now = sales.filter((s) => span(s) === 'now'), before = sales.filter((s) => span(s) === 'before');
  const monthly = w.months.map((mo) => { const p = sales.filter((s) => s.date.startsWith(mo)).map((s) => s.price); return { month: mo, ...stat(p) }; });
  const byCity = {}, byTown = {};
  for (const s of [...now, ...before]) for (const [group, slug] of [[byCity, citySlug(s.city)], [byTown, townAt(s.x, s.y)]]) {
    if (!slug) continue;
    const c = (group[slug] ??= { now: [], before: [], bands: BANDS.map(() => 0), byMonth: {} });
    c[span(s)].push(s.price);
    (c.byMonth[s.date.slice(0, 7)] ??= []).push(s.price);
    if (span(s) === 'now') c.bands[BANDS.findIndex(([, lo, hi]) => s.price >= lo && s.price < hi)]++;
  }
  const grouped = (g) => Object.fromEntries(Object.entries(g).map(([slug, c]) => [slug, { now: stat(c.now), before: stat(c.before), bands: c.bands,
    monthly: w.months.map((mo) => ({ month: mo, ...stat(c.byMonth[mo] ?? []) })) }]));
  const towns = grouped(byTown);
  const cities = Object.fromEntries(Object.entries(byCity).map(([slug, c]) => [slug, { now: stat(c.now), before: stat(c.before), bands: c.bands,
    // Month by month (the 24 months, oldest first) for the guides' monthly update (Jason, Dec 9, 2026).
    monthly: w.months.map((mo) => ({ month: mo, ...stat(c.byMonth[mo] ?? []) })) }]));
  const bands = BANDS.map(([label, lo, hi]) => ({ label, now: now.filter((s) => s.price >= lo && s.price < hi).length, before: before.filter((s) => s.price >= lo && s.price < hi).length }));
  return { through: w.through, from: w.from, beforeFrom: w.beforeFrom, beforeThrough: w.beforeThrough, now: stat(now.map((s) => s.price)), before: stat(before.map((s) => s.price)), monthly, bands, cities, towns };
}

let loading;
/** { at, mode, ...summarize() }; mode 'off' and no numbers when the MLS feed isn't set up or the download failed. */
export function loadLuxurySales() {
  return (loading ??= (async () => {
    const w = windows();
    const empty = { at: null, mode: 'off', through: w.through, from: w.from, now: null, before: null, monthly: [], bands: [], cities: {} };
    if (process.env.LUXURY_SALES_FIXTURE && process.env.NETLIFY !== 'true') return JSON.parse(readFileSync(process.env.LUXURY_SALES_FIXTURE, 'utf8'));
    const mode = mlsMode();
    const key = (process.env.REPLIERS_API_KEY ?? '').trim();
    if (mode === 'off' || !key || (process.env.MLS_FIXTURE && process.env.NETLIFY !== 'true')) return empty;
    if (existsSync(CACHE)) {
      try {
        const old = JSON.parse(readFileSync(CACHE, 'utf8'));
        if (old.through === w.through && old.version === 3 && Date.now() - Date.parse(old.at) < WEEK) return old;
      } catch { /* download again */ }
    }
    try {
      const started = Date.now();
      const [W, S, E, N] = TWIN_CITIES_BOX;
      const body = { map: [[[W, N], [E, N], [E, S], [W, S], [W, N]]] };
      const raw = new Map();
      let pages = 1;
      for (let page = 1; page <= 80 && page <= pages; page++) {
        const r = await ask(key, { status: 'U', lastStatus: 'Sld', type: 'Sale', minSoldDate: w.before[0], minSoldPrice: LUXURY_MIN, sortBy: 'soldDateDesc',
          resultsPerPage: 100, pageNum: page, fields: 'mlsNumber,soldPrice,soldDate,status,lastStatus,class,type,address,details,permissions,map' }, body);
        for (const l of r.data.listings ?? []) raw.set(l.mlsNumber, l);
        pages = r.data.numPages ?? 1;
      }
      const sales = [];
      for (const l of raw.values()) {
        const date = String(l.soldDate ?? '').slice(0, 10), price = Number(l.soldPrice);
        if (!(price >= LUXURY_MIN) || !date || date < w.before[0] || date >= w.now[1]) continue;
        if (homeType(l) === 'land' || soldChoices(l).hide) continue;
        sales.push({ price, date, city: l.address?.city ?? '', x: Number(l.map?.longitude), y: Number(l.map?.latitude) });
      }
      const status = { records: raw.size, kept: sales.length, pages, seconds: Math.round((Date.now() - started) / 1000) };
      if (pages > 80) status.truncated = true;
      console.log(`Luxury sales: ${raw.size} $1M+ sold records, ${sales.length} kept (${status.seconds} s)`);
      const out = { version: 3, at: new Date().toISOString(), mode, ...summarize(sales, w), status };
      mkdirSync(new URL('.cache-keep/', root), { recursive: true });
      writeFileSync(CACHE, JSON.stringify(out));
      return out;
    } catch (err) {
      try {
        const old = JSON.parse(readFileSync(CACHE, 'utf8'));
        if (old.version >= 1) { console.error(`Luxury sales: download failed (${err.message}); keeping the snapshot from ${old.at}`); return { ...old, status: { ...old.status, keptOlder: true, error: err.message } }; }
      } catch { /* none */ }
      console.error(`Luxury sales: download failed, building without the snapshot: ${err.message}`);
      return { ...empty, status: { error: err.message } };
    }
  })());
}
