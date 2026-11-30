// /mls-status.json: what the MLS listing download did during the last build (counts, settings seen, errors).
// Never includes the API key. Used to diagnose missing homes-for-sale pages without opening Netlify's logs.
import { loadFeed } from '../lib/mls-feed.mjs';
import { loadLakeSales } from '../lib/lake-sales.mjs';
import { loadLuxurySales } from '../lib/luxury-sales.mjs';

export async function GET() {
  const feed: any = await loadFeed();
  const lake: any = await loadLakeSales();
  const lux: any = await loadLuxurySales();
  const body = {
    builtAt: new Date().toISOString(),
    // The git commit Netlify built (scripts/site-check/after-deploy.sh waits for the one just pushed).
    commit: process.env.COMMIT_REF ?? null,
    mode: feed.mode,
    listingsAt: feed.at,
    listings: feed.listings.length,
    sample: !!feed.fixture,
    ...(feed.status ?? {}),
    // The lake sales snapshot (src/lib/lake-sales.mjs): counts and the first error only.
    lakeSales: { at: lake.at, through: lake.through, lakes: Object.keys(lake.lakes ?? {}).length, ...(lake.status ?? {}) },
    // The $1M+ sales snapshot for /luxury (src/lib/luxury-sales.mjs).
    luxurySales: { at: lux.at, through: lux.through, sold12: lux.now?.sold ?? null, ...(lux.status ?? {}) },
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/json' } });
}
