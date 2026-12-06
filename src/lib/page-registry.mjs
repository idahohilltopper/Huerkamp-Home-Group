// Pages that come and go with the MLS feed (subdivisions, new-construction developments) used to vanish when the homes
// for sale in them dropped below the page minimum, so an address Google had ranked turned into a 404 (Dec 6, 2026:
// /subdivisions pages get a 15.6% click rate in Search Console). Every such page published is remembered here and keeps
// being built, with "no homes for sale right now", the last count we published and nearby homes for sale.
// The list is the committed seed (src/data/page-seed/<kind>.json: the pages live on Dec 6, 2026) plus every page a real
// build has published since (.cache-keep/pages-<kind>.json, kept between builds by netlify-plugin-cache in netlify.toml).
// Preview and sample-home builds read it but never write it.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// The build bundles this file elsewhere, so paths start from the project folder (as in src/lib/lake-sales.mjs).
const root = pathToFileURL(`${process.cwd()}/`);
const seedFile = (kind) => new URL(`src/data/page-seed/${kind}.json`, root);
const keepFile = (kind) => new URL(`.cache-keep/pages-${kind}.json`, root);
const read = (u) => { try { return existsSync(u) ? JSON.parse(readFileSync(u, 'utf8')) : []; } catch { return []; } };

/** path → { path, name, community, city, n, median, at } for every page of this kind ever published (n: homes for sale
 * on that page the last time it had them, at: that build's date; both null for seed pages not seen since). */
export function loadRegistry(kind) {
  const out = new Map();
  for (const e of [...read(seedFile(kind)), ...read(keepFile(kind))]) if (e?.path && e?.name) out.set(e.path, { n: null, median: null, at: null, ...out.get(e.path), ...e });
  return out;
}

/** Record the pages this build published with homes for sale. Real builds only. */
export function saveRegistry(kind, reg, live, { at, write }) {
  for (const p of live) reg.set(p.path, { path: p.path, name: p.name, community: p.community, city: p.city, n: p.listings.length, median: p.median ?? null, at });
  if (!write) return;
  try {
    mkdirSync(new URL('.cache-keep/', root), { recursive: true });
    writeFileSync(keepFile(kind), JSON.stringify([...reg.values()]));
  } catch (e) { console.warn(`[page-registry] could not save ${kind}: ${e.message}`); }
}
