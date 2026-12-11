// Site check: clicks through the main features like a buyer would (Playwright).
// Form sends to /api/lead and /api/alerts are intercepted, so no test leads reach Follow Up Boss.
// Run from the repo folder: node scripts/site-check/smoke.cjs
//   SITE_BASE=http://localhost:4400   test a local build before it goes live (scripts/site-check/preflight.sh)
//   BROWSER=webkit | firefox | chromium (default)   the engine: webkit is Safari's (iPhone, Mac), firefox is Firefox's
// Steps that need the live site's own listing pages, or a Chrome-only switch, are skipped where they can't run.
const pw = require('playwright');
const BROWSER = process.env.BROWSER || 'chromium';
const engine = pw[BROWSER];
const BASE = (process.env.SITE_BASE || 'https://www.huerkamphomes.com').replace(/\/$/, '');
// Safari reports a map-image download cut off because the tab closed (our test moving on) as an "access control"
// error; that isn't something a visitor sees, so it isn't counted.
const NOISE = /due to access control checks|Load failed|NetworkError when attempting to fetch|The operation was aborted|AbortError/i;
const LOCAL = /localhost|127\.0\.0\.1/.test(BASE);
// A phone of the right kind for the engine (Firefox can't pretend to be a phone, so it gets a phone-sized window).
const PHONE = BROWSER === 'webkit' ? pw.devices['iPhone 14'] : BROWSER === 'chromium' ? pw.devices['Pixel 7'] : { viewport: { width: 390, height: 844 } };
const results = [];
const ok = (name, pass, info = '') => { results.push(`${pass ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`); };
(async () => {
  const b = await engine.launch();
  // Never send our own test visits to Meta Pixel or Google Analytics: their hits are answered here and go nowhere
  // (until Nov 10, 2026 every check run showed up in Google Analytics as ~60 visitors).
  { const nc = b.newContext.bind(b); b.newContext = async (o) => { const c = await nc(o); await c.route(/facebook\.com\/tr|google-analytics\.com\/g\/collect|analytics\.google\.com\/g\/collect/, (r) => r.fulfill({ status: 200, body: "" })); await c.addInitScript(() => { try { if (localStorage.getItem("hhg-resume-test") !== "1") sessionStorage.setItem("hhg-resumed", "1"); if (localStorage.getItem("hhg-nudge-test") !== "1") sessionStorage.setItem("hhg-ss-nudged", "1"); } catch {} }); return c; }; }
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
  const leads = [];
  await ctx.route('**/api/lead', async (r) => { leads.push(r.request().postDataJSON()); await r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
  await ctx.route('**/api/alerts/**', async (r) => { await r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
  await ctx.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' })); // our own test runs aren't visitor errors
  const skip = (name, why) => results.push(`SKIP  ${name}  — ${why}`);
  const errors = [];
  // Each step gets a fresh tab, so one page still busy (a redirect, a running search) can't break the next step's
  // navigation. Safari and Firefox abort a navigation that starts while the page is still navigating; Chrome doesn't.
  let p = null;
  const fresh = async () => {
    await p?.close().catch(() => {});
    p = await ctx.newPage();
    p.on('pageerror', (e) => { if (!NOISE.test(e.message)) errors.push(`${p.url()} :: ${e.message.slice(0, 120)}`); });
    p.__console = [];
    p.on('console', (m) => { if (m.type() === 'error') p.__console.push(m.text().slice(0, 140)); });
    p.on('framenavigated', (f) => { if (f === p.mainFrame()) (p.__navs ??= []).push(f.url().replace(BASE, '')); });
  };
  // What the page looked like when a step failed, so a failure in a browser we can't run here can be understood
  // from the log alone: the address, every page it went to, the results cards and where they sit, console errors.
  const diagnose = async () => {
    try {
      const d = await p.evaluate(() => {
        const r = document.querySelector('[data-results]'), c = document.querySelector('[data-results] .lcard');
        const box = (e) => { if (!e) return 'none'; const b = e.getBoundingClientRect(), st = getComputedStyle(e); return `${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)} display=${st.display} visibility=${st.visibility}`; };
        return `cards=${document.querySelectorAll('[data-results] .lcard').length}; results ${box(r)}; first card ${box(c)}; map=${document.querySelector('.leaflet-container') ? 'backup' : document.querySelector('.maplibregl-canvas') ? 'main' : 'none'}; window ${innerWidth}x${innerHeight}`;
      });
      return `[at ${p.url().replace(BASE, '')}; went to: ${(p.__navs ?? []).join(' > ')}; ${d}; console errors: ${(p.__console ?? []).slice(0, 3).join(' | ') || 'none'}]`;
    } catch (e) { return `[no page details: ${e.message.slice(0, 80)}]`; }
  };
  const step = async (name, fn) => {
    await fresh();
    try { await fn(); } catch (e) {
      // A navigation aborted by the browser itself (not the site) gets one more try on a new tab.
      if (/interrupted by|NS_BINDING_ABORTED|NS_ERROR_ABORT|frame was detached/.test(e.message)) {
        await fresh();
        try { return await fn(); } catch (e2) { e = e2; }
      }
      ok(name, false, `${e.message.replace(/\s+/g, ' ').slice(0, 300)} ${await diagnose()}`);
    }
  };

  await step('Home page + city search', async () => {
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.fill('#hsrch-q', 'Lakeville'); await p.waitForTimeout(400);
    await p.press('#hsrch-q', 'Enter'); await p.waitForURL(/home-search/, { timeout: 15000 });
    await p.waitForSelector('[data-results] .lcard', { timeout: 20000 });
    const n = await p.$$eval('[data-results] .lcard', (e) => e.length);
    ok('Home page + city search', n > 0, `${n} homes shown, ${p.url().replace(BASE, '')}`);
  });
  await step('Address suggestions (Google)', async () => {
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.click('#hsrch-q'); await p.type('#hsrch-q', '14300 Nicol', { delay: 80 });
    await p.waitForSelector('.hsrch__addr', { timeout: 10000 });
    ok('Address suggestions (Google)', true, (await p.textContent('.hsrch__addr')).replace(/\s+/g, ' '));
  });
  if (LOCAL) skip('Map search + open a home', 'needs the live listing pages'); else await step('Map search + open a home', async () => {
    await p.goto(BASE + '/home-search?view=map', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('[data-results] .lcard a', { timeout: 20000 });
    await p.waitForSelector('.maplibregl-canvas, .leaflet-container', { timeout: 20000 }); // the main map, or the backup map in browsers without 3D graphics
    const href = await p.getAttribute('[data-results] .lcard a[href^="/homes/"]', 'href');
    ok('Map search loads with map', true, `first home ${href}`);
    await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {}); // the page may reload itself once right after a deploy
    await p.goto(BASE + href, { waitUntil: 'domcontentloaded' });
    const photos = await p.$$eval('img', (e) => e.filter((i) => /photo|cdn\.repliers|repliers/.test(i.src)).length);
    ok('Listing page', (await p.title()).length > 5, `${await p.title()} · ${photos} photo images`);
    const showing = p.locator('form[data-lead="showing"]');
    if (await showing.count()) {
      // The tour form asks for the day and time first; "Continue" shows the name, email and phone fields.
      const cont = showing.locator('[data-tour-next]');
      if (await cont.count() && await cont.isVisible()) await cont.click();
      for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Smoke'], ['email', 'smoke@example.com'], ['phone', '6125550100']]) await showing.locator(`[name=${n}]`).fill(v).catch(() => {});
      for (const s of await showing.locator('select[required]').all()) await s.selectOption({ index: 1 });
      // Wait up to 10 s for the send: a listing with many photos can keep a slow browser busy (Safari once took over 1.5 s).
      await showing.locator('button[type=submit]').click();
      for (let t = 0; t < 20 && !leads.some((l) => l.form === 'showing'); t++) await p.waitForTimeout(500);
      const sent = leads.some((l) => l.form === 'showing');
      // When it isn't sent, say which fields the browser refused (its own form check), so a Safari-only problem is clear.
      const bad = sent ? '' : await showing.evaluate((f) => [...f.querySelectorAll(':invalid')].map((e) => `${e.name || e.id}: ${e.validationMessage}`).join('; '));
      const btn = sent ? '' : ` [button shows "${(await showing.locator('button[type=submit]').textContent()).trim()}"]`;
      ok('Schedule a showing form', sent, `${(await showing.locator('.form__status').textContent()).trim()}${bad ? ` [fields refused: ${bad}]` : ''}${btn}`);
    } else ok('Schedule a showing form', false, 'form not found');
    // Nearby homes strip under Neighborhood: the arrow scrolls it sideways.
    const strip = p.locator('.home__nearby').first();
    if (await strip.count()) {
      await strip.scrollIntoViewIfNeeded();
      const list = strip.locator('[data-strip-list]');
      const wide = await list.evaluate((e) => e.scrollWidth > e.clientWidth + 10);
      await strip.locator('[data-strip-step="1"]').click();
      await p.waitForTimeout(900);
      const moved = await list.evaluate((e) => e.scrollLeft > 0);
      ok('Listing page: nearby homes arrows', !wide || moved, `${await list.locator('li').count()} homes${wide ? (moved ? ', arrow scrolled' : ', arrow did not scroll') : ', all fit'}`);
    } else ok('Listing page: nearby homes arrows', true, 'no nearby homes on this listing');
  });
  // Share a home (Nov 10, 2026): the Share button opens the "Share this home" box with the home's link (desktop).
  await step('Listing page: share', async () => {
    await p.goto(BASE + '/homes-for-sale/minneapolis', { waitUntil: 'domcontentloaded' });
    const href = await p.getAttribute('a[href^="/homes/"]:not([href^="/homes/listing"])', 'href').catch(() => null);
    if (!href) return ok('Listing page: share', true, 'no listing pages to try');
    await p.goto(BASE + href, { waitUntil: 'domcontentloaded' });
    await p.locator('.home__actions [data-share]').first().click();
    await p.waitForSelector('dialog.share-dlg[open]', { timeout: 5000 });
    const link = await p.inputValue('dialog.share-dlg input');
    await p.click('dialog.share-dlg [data-m="copy"]');
    await p.waitForTimeout(400);
    const status = (await p.textContent('dialog.share-dlg .share-dlg__status'))?.trim();
    await p.keyboard.press('Escape');
    ok('Listing page: share', link.includes('/homes/') && link.includes('utm_source=share') && status === 'Link copied.', `${link.replace(/^https?:\/\/[^/]+/, '').slice(0, 70)} · ${status || 'no status'}`);
  });
  // Map search "Save search" (Nov 11, 2026): opens the alert form in a popup over the map, and puts it back on close.
  await step('Map search: Save search popup', async () => {
    // As a visitor who already signed up (no nudge on the page): the popup must work and throw no errors (Nov 11, 2026).
    await p.goto(BASE + '/home-search?place=lakeville', { waitUntil: 'load' });
    await p.evaluate(() => { try { localStorage.setItem('hhg-registered', '1'); } catch {} });
    await p.reload({ waitUntil: 'load' });
    await p.locator('a.hs-save').first().click();
    await p.waitForSelector('dialog.ss-dlg[open] form[data-lead="community-alert"]', { timeout: 5000 });
    const summary = (await p.textContent('dialog.ss-dlg [data-alert-summary]').catch(() => '')) ?? '';
    await p.click('dialog.ss-dlg .ss-dlg__x');
    const back = await p.locator('#alerts form[data-lead="community-alert"]').count();
    ok('Map search: Save search popup', back === 1 && /lakeville/i.test(summary), `popup showed "${summary.trim().slice(0, 60)}"; form back in place: ${back === 1}`);
  });
  // Blog posts end with a new-listing sign-up (Nov 11, 2026): the story's town, or the whole Twin Cities.
  await step('Blog post: listing sign-up', async () => {
    await p.goto(BASE + '/blog/campbell-shores-prior-lake-new-homes-campbell-lake', { waitUntil: 'domcontentloaded' });
    const town = await p.$eval('form[data-lead="community-alert"]', (f) => ({ q: f.dataset.alertQuery ?? '', consent: !!f.querySelector('[name=smsConsent]') })).catch(() => null);
    await p.goto(BASE + '/blog/best-time-to-sell-a-house-in-minnesota', { waitUntil: 'domcontentloaded' });
    const general = await p.$eval('form[data-lead="community-alert"]', (f) => ({ q: f.dataset.alertQuery ?? '', area: !!f.querySelector('[name=message]') })).catch(() => null);
    ok('Blog post: listing sign-up', !!town && /prior-lake/.test(town.q) && town.consent && !!general && !general.q && general.area,
      `local story: ${town ? `saved search ${town.q}` : 'no form'}; general post: ${general ? (general.area ? 'asks for the area' : 'form without area') : 'no form'}`);
  });
  // Sign-up popup (Jason, Nov 11, 2026): name, email, phone and the Privacy Policy box are required; the call/text
  // consent box is optional and unchecked (TCPA). Checked in the page itself; nothing is sent.
  await step('Sign-up form: required fields', async () => {
    await p.goto(BASE + '/homes-for-sale/minneapolis', { waitUntil: 'domcontentloaded' });
    const href = await p.getAttribute('a[href^="/homes/"]:not([href^="/homes/listing"])', 'href').catch(() => null);
    if (!href) return ok('Sign-up form: required fields', true, 'no listing pages to try');
    await p.goto(BASE + href, { waitUntil: 'load' });
    const s = await p.$eval('form[data-lead="register"]', (f) => ({
      req: ['firstName', 'lastName', 'email', 'phone', 'privacyAgree'].filter((n) => !f.querySelector(`[name=${n}]`)?.required),
      sms: f.querySelector('[name=smsConsent]') ? (f.querySelector('[name=smsConsent]').required || f.querySelector('[name=smsConsent]').checked ? 'required or pre-checked' : 'optional') : 'missing',
    })).catch((e) => ({ req: ['form missing'], sms: e.message }));
    ok('Sign-up form: required fields', !s.req.length && s.sms === 'optional', `${s.req.length ? `not required: ${s.req.join(', ')}` : 'name, email, phone, privacy box required'}; call/text box ${s.sms}`);
  });
  // NorthstarMLS Rule 12.3(i): the disclaimer is at least as large as the largest listing text on the page (price, stats).
  await step('MLS disclaimer size', async () => {
    await p.goto(BASE + '/homes-for-sale/minneapolis', { waitUntil: 'domcontentloaded' });
    const href = await p.getAttribute('a[href^="/homes/"]:not([href^="/homes/listing"])', 'href').catch(() => null);
    if (!href) return ok('MLS disclaimer size', true, 'no listing pages to try');
    await p.goto(BASE + href, { waitUntil: 'domcontentloaded' });
    const s = await p.evaluate(() => {
      const px = (sel) => Math.max(0, ...[...document.querySelectorAll(sel)].map((e) => parseFloat(getComputedStyle(e).fontSize)));
      return { disc: px('.idx-disc__big'), listing: px('.home__price, .home__stats dd, .home__title, .lcard__price') };
    });
    ok('MLS disclaimer size', s.disc > 0 && s.disc >= s.listing, `disclaimer ${s.disc}px, largest listing text ${s.listing}px`);
  });
  // Activity feed for Follow Up Boss (Nov 11, 2026, like Ylopo's): a known visitor's home views (once per home per day)
  // and map searches (after 8 s without changes) are sent by email only. /api/lead is intercepted, nothing reaches FUB.
  await step('Known visitor: views and searches reach Follow Up Boss', async () => {
    const ec = await b.newContext();
    await ec.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); localStorage.setItem('hhg-fav-me', JSON.stringify({ firstName: 'Test', lastName: 'Activity', email: 'smoke-activity@example.com', phone: '' })); } catch {} });
    const sent = [];
    await ec.route('**/api/lead', (r) => { sent.push(r.request().postDataJSON()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
    await ec.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    await ec.route(/google-analytics\.com|googletagmanager\.com\/.*collect|facebook\.com\/tr/, (r) => r.fulfill({ status: 204, body: '' }));
    const m = await ec.newPage();
    try {
      await m.goto(BASE + '/homes-for-sale/minneapolis', { waitUntil: 'domcontentloaded' });
      const href = await m.getAttribute('a[href^="/homes/"]:not([href^="/homes/listing"])', 'href').catch(() => null);
      if (!href) return ok('Known visitor: views and searches reach Follow Up Boss', true, 'no listing pages to try');
      for (let i = 0; i < 2; i++) { await m.goto(BASE + href, { waitUntil: 'load' }); await m.waitForTimeout(1500); }
      const views = sent.filter((l) => l.form === 'activity-view');
      await m.locator('.home__actions [data-share]').first().click();
      await m.click('dialog.share-dlg [data-m="copy"]');
      for (let t = 0; t < 10 && !sent.some((l) => l.form === 'hot-share'); t++) await m.waitForTimeout(300);
      const shared = sent.some((l) => l.form === 'hot-share' && l.fields?.shareMethod === 'copy');
      await m.goto(BASE + '/home-search?place=lakeville&min=300000', { waitUntil: 'load' });
      for (let t = 0; t < 30 && !sent.some((l) => l.form === 'activity-search'); t++) await m.waitForTimeout(500);
      const search = sent.find((l) => l.form === 'activity-search');
      const good = views.length === 1 && views[0].fields?.email === 'smoke-activity@example.com' && !!views[0].fields?.propMls && !views[0].fields?.firstName
        && shared && !!search && /lakeville/i.test(search.fields?.searchUrl ?? '');
      ok('Known visitor: views and searches reach Follow Up Boss', good, `${views.length} view event(s) for 2 visits (MLS ${views[0]?.fields?.propMls ?? '?'}); share ${shared ? 'sent' : 'not sent'}; search: ${search ? search.fields.search : 'not sent'}`);
    } finally { await ec.close(); }
  });
  // Seller signals (Nov 14, 2026): a known visitor reading a selling page (once a day) and searching sold homes.
  await step('Known visitor: seller signals', async () => {
    const ec = await b.newContext();
    await ec.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); localStorage.setItem('hhg-fav-me', JSON.stringify({ firstName: 'Test', lastName: 'Seller', email: 'smoke-seller@example.com', phone: '' })); } catch {} });
    const sent = [];
    await ec.route('**/api/lead', (r) => { sent.push(r.request().postDataJSON()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
    await ec.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    await ec.route(/google-analytics\.com|googletagmanager\.com\/.*collect|facebook\.com\/tr/, (r) => r.fulfill({ status: 204, body: '' }));
    const m = await ec.newPage();
    try {
      for (let i = 0; i < 2; i++) { await m.goto(BASE + '/when-to-sell', { waitUntil: 'load' }); await m.waitForTimeout(1200); }
      const pages = sent.filter((l) => l.form === 'activity-seller');
      await m.goto(BASE + '/home-search?status=sold&place=lakeville', { waitUntil: 'load' });
      for (let t = 0; t < 30 && !sent.some((l) => l.form === 'activity-sold'); t++) await m.waitForTimeout(500);
      const sold = sent.find((l) => l.form === 'activity-sold');
      ok('Known visitor: seller signals', pages.length === 1 && pages[0].page === '/when-to-sell' && !!sold && !sent.some((l) => l.form === 'activity-search'),
        `selling page sent ${pages.length}× for 2 visits; sold search ${sold ? 'sent' : 'not sent'}`);
    } finally { await ec.close(); }
  });
  // Lead channel (Dec 10, 2026): a visitor who arrives from a Google ad, browses, then sends the /sell form sends the ad
  // details with it (src/layouts/Base.astro "hhg-src"; Follow Up Boss tag and campaign fields: src/lib/lead.mjs).
  await step('Lead form: ad source carried to the lead', async () => {
    const ec = await b.newContext();
    await ec.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    const sent = [];
    await ec.route('**/api/lead', (r) => { sent.push(r.request().postDataJSON()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
    await ec.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    const m = await ec.newPage();
    try {
      await m.goto(BASE + '/buy?utm_source=google&utm_medium=cpc&utm_campaign=smoke-test&gclid=SMOKE123', { waitUntil: 'domcontentloaded' });
      await m.goto(BASE + '/sell', { waitUntil: 'domcontentloaded' });
      const f = m.locator('form[data-lead]').first();
      await f.waitFor({ timeout: 15000 });
      for (const [n, v] of [['address', '1 Test St'], ['firstName', 'Test'], ['lastName', 'Source'], ['email', 'smoke-source@example.com'], ['phone', '6125550100'], ['message', 'test']]) {
        const el = f.locator(`[name=${n}]`); if (await el.count() && await el.isVisible()) await el.fill(v);
      }
      for (const sel of await f.locator('select[required]').all()) await sel.selectOption({ index: 1 }).catch(() => {});
      await m.keyboard.press('Escape').catch(() => {}); // close the address suggestions
      await m.waitForTimeout(2600);
      await f.locator('button[type=submit]').click();
      for (let i = 0; i < 20 && !sent.some((l) => l.form === 'home-value'); i++) await m.waitForTimeout(500);
      const s = sent.find((l) => l.form === 'home-value')?.src?.last ?? {};
      ok('Lead form: ad source carried to the lead', s.gclid === 'SMOKE123' && s.utm_campaign === 'smoke-test' && s.landing === '/buy',
        sent.length ? `sent with ${JSON.stringify(s).slice(0, 160)}` : 'form not sent');
    } finally { await ec.close(); }
  });
  // A lead form sent before the page's scripts have loaded (slow phone, listing with many photos) must still be sent,
  // without the page reloading or the details landing in the address (found Nov 9, 2026). Scripts are held back 4 s.
  await step('Form sent while the page is still loading', async () => {
    const ec = await b.newContext();
    await ec.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    const sent = [];
    await ec.route('**/api/lead', (r) => { sent.push(r.request().postDataJSON()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); });
    await ec.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    await ec.route('**/_astro/*.js', async (r) => { await new Promise((x) => setTimeout(x, 4000)); r.continue().catch(() => {}); });
    const m = await ec.newPage();
    try {
      await m.goto(BASE + '/contact', { waitUntil: 'commit' });
      const f = m.locator('form[data-lead="contact"]').first();
      await f.locator('[name=email]').waitFor({ timeout: 20000 });
      for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Early'], ['email', 'smoke-early@example.com'], ['phone', '6125550100'], ['message', 'test']]) {
        const el = f.locator(`[name=${n}]`); if (await el.count()) await el.fill(v);
      }
      for (const sel of await f.locator('select[required]').all()) await sel.selectOption({ index: 1 }).catch(() => {});
      const url = m.url();
      await f.locator('button[type=submit]').click({ noWaitAfter: true });
      for (let t = 0; t < 30 && !sent.length; t++) await m.waitForTimeout(500);
      const leaked = m.url() !== url || /early/.test(m.url());
      ok('Form sent while the page is still loading', sent.length === 1 && !leaked, sent.length ? 'held until ready, then sent once' : `not sent${leaked ? '; the page reloaded with the details in its address' : ''}`);
    } finally { await ec.close(); }
  });
  // "Remove boundary" (Jason, Nov 9, 2026): drops the town's outline and searches the map area instead.
  await step('Map: remove boundary', async () => {
    await p.setViewportSize({ width: 1366, height: 900 });
    await p.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => !!window.__hsMap, null, { timeout: 25000 });
    await p.waitForSelector('[data-results] .lcard', { timeout: 20000 });
    const btn = p.locator('[data-remove-boundary]');
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await btn.click();
    await p.waitForFunction(() => !new URLSearchParams(location.search).get('place') && !!new URLSearchParams(location.search).get('bbox'), null, { timeout: 15000 });
    await p.waitForSelector('[data-results] .lcard', { timeout: 20000 });
    // The map can take a moment to redraw after the outline is removed (Dec 2, 2026: two runs read it after 1 s and
    // still saw it; by hand it was gone every time), so wait up to 6 s for it to clear before judging.
    await p.waitForFunction(() => { const { kind, map } = window.__hsMap; return kind === 'main' ? map.queryRenderedFeatures({ layers: ['place-line', 'place-fill'].filter((l) => map.getLayer(l)) }).length === 0 : !map.__place; }, null, { timeout: 6000 }).catch(() => {});
    const outline = await p.evaluate(() => {
      const { kind, map } = window.__hsMap;
      if (kind === 'main') return map.queryRenderedFeatures({ layers: ['place-line', 'place-fill'].filter((l) => map.getLayer(l)) }).length;
      return map.__place ? 1 : 0;
    });
    const n = await p.$$eval('[data-results] .lcard', (e) => e.length);
    ok('Map: remove boundary', outline === 0 && n > 0 && await btn.isHidden(), `outline ${outline ? 'still shown' : 'gone'}, ${n} homes in the map area`);
  });
  // "Draw boundary" pencil (Jason, Nov 9, 2026): its label shows on hover; drawing a shape searches inside it.
  await step('Map: draw boundary', async () => {
    await p.setViewportSize({ width: 1366, height: 900 });
    await p.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => !!window.__hsMap, null, { timeout: 25000 });
    await p.waitForSelector('[data-results] .lcard', { timeout: 20000 });
    await p.waitForTimeout(1500);
    const pencil = p.locator('[data-draw]');
    await pencil.hover(); await p.waitForTimeout(300);
    const tip = await p.locator('[data-draw] .hs-map__tip').evaluate((e) => ({ text: e.textContent.trim(), op: getComputedStyle(e).opacity }));
    if (tip.text !== 'Draw boundary' || Number(tip.op) < 0.9) throw new Error(`the pencil's "Draw boundary" label didn't show on hover (${tip.text}, opacity ${tip.op})`);
    await pencil.click();
    const box = await p.locator('[data-sketch]').boundingBox();
    if (!box) throw new Error('the drawing layer did not open');
    const cx = box.x + box.width / 2, cy = box.y + box.height / 2, r = Math.min(box.width, box.height) / 4;
    await p.mouse.move(cx - r, cy - r); await p.mouse.down();
    for (const [x, y] of [[cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r], [cx - r, cy - r + 5]]) await p.mouse.move(x, y, { steps: 12 });
    await p.mouse.up();
    await p.waitForFunction(() => !!new URLSearchParams(location.search).get('poly') && !new URLSearchParams(location.search).get('place'), null, { timeout: 15000 });
    await p.waitForTimeout(2000);
    const outline = await p.evaluate(() => { const { kind, map } = window.__hsMap; return kind === 'main' ? map.queryRenderedFeatures({ layers: ['place-line'].filter((l) => map.getLayer(l)) }).length : map.__place ? 1 : 0; });
    const n = await p.$$eval('[data-results] .lcard', (e) => e.length);
    const remove = await p.locator('[data-remove-boundary]').isVisible();
    ok('Map: draw boundary', outline > 0 && remove, `label on hover; shape drawn and outlined, ${n} homes listed; "Remove boundary" ${remove ? 'shown' : 'missing'}`);
  });
  await step('Sold homes view', async () => {
    await p.goto(BASE + '/home-search?status=sold&place=lakeville', { waitUntil: 'domcontentloaded' });
    await p.waitForSelector('[data-results] .lcard', { timeout: 25000 });
    const n = await p.$$eval('[data-results] .lcard', (e) => e.length);
    // A sold home opens its own sold page (reported Nov 9, 2026: sold homes on the map couldn't be opened).
    await p.click('[data-results] .lcard--sold a');
    await p.waitForURL(/\/listings\/property\?mlsNumber=/, { timeout: 15000 });
    await p.waitForSelector('h1:has-text("Sold:")', { timeout: 20000 });
    ok('Sold homes view', true, `${n} sold homes; opened ${(await p.textContent('h1')).trim().slice(0, 60)}`);
  });
  // City market pages: the "What's your <city> home worth?" box opens the estimate with the address filled in.
  await step('Market page: home value box', async () => {
    await p.goto(BASE + '/market/plymouth', { waitUntil: 'domcontentloaded' });
    await p.fill('[data-hvbox] [name=address]', '3400 Plymouth Blvd');
    await p.fill('[data-hvbox] [name=zip]', '55447');
    await p.click('[data-hvbox] button[type=submit]');
    await p.waitForURL(/home-estimate/, { timeout: 15000, waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => document.querySelector('#es-address')?.value === '3400 Plymouth Blvd', null, { timeout: 10000 });
    ok('Market page: home value box', true, `opened ${new URL(p.url()).pathname} with the address filled in`);
  });
  await step('Instant home estimate', async () => {
    // The county-records box (Nov 24, 2026) gets a stand-in answer, so this step doesn't depend on one home's records;
    // the real lookup is checked hourly by services.mjs.
    await p.route('**/api/public-record**', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, last: { price: 335000, date: '2012-09-24' }, prior: null, source: 'Public Record Data' }) }));
    await p.goto(BASE + '/home-estimate?address=17000+Kenwood+Trail%2C+Lakeville&zip=55044', { waitUntil: 'domcontentloaded' });
    // Step 1: the home's details show the range with no contact details (Nov 12, 2026).
    const f = p.locator('[data-estimate-form]');
    await f.locator('[name=sqft]').fill('2000');
    await f.locator('[name=beds]').selectOption({ index: 3 }).catch(() => {});
    await f.locator('button[type=submit]').click();
    await p.waitForSelector('.est__range', { timeout: 30000 });
    const range = (await p.textContent('.est__range')).trim();
    await p.waitForSelector('[data-est-record]:not([hidden])', { timeout: 10000 });
    const rec = (await p.textContent('[data-est-record]')).replace(/\s+/g, ' ');
    if (!/\$335,000 in September 2012/.test(rec) || !/Source: Public Record Data/.test(rec)) throw new Error(`county records box said: ${rec.slice(0, 120)}`);
    // Step 2: name, email and phone unlock the sales behind the number (the lead is intercepted, never sent).
    const lead = p.locator('[data-est-lead]');
    await lead.waitFor({ state: 'visible', timeout: 10000 });
    for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Smoke'], ['email', 'smoke@example.com'], ['phone', '6125550100']]) await lead.locator(`[name=${n}]`).fill(v);
    if ((await lead.locator('[name=address]').inputValue()) !== '17000 Kenwood Trail, Lakeville') throw new Error('the lead form did not carry the address');
    await lead.locator('button[type=submit]').click();
    await p.waitForSelector('[data-est-comps]:not([hidden]) .est__mailed', { timeout: 15000 });
    const comps = await p.locator('.est-comp').count();
    ok('Instant home estimate', comps > 0, `${range}; county records box shown; full report showed ${comps} sales`);
  });
  for (const [path, form] of [['/contact', 'contact'], ['/cash-offer', 'cash-offer'], ['/expired-listing', 'expired'], ['/sell', null],
    // Lead forms added 2026-11-07/08: lake report, new construction (hub and a builder page), land, hobby farms, first-time buyer.
    ['/lake-homes/brainerd', 'lake-report'], ['/new-construction', 'new-construction'], ['/new-construction/builders/lennar', 'new-construction'],
    ['/land-for-sale', 'community-alert'], ['/hobby-farms-for-sale-mn', 'community-alert'], ['/zip-codes/woodbury-mn', 'community-alert'], ['/commute/downtown-minneapolis/maple-grove', 'community-alert'], ['/duplexes-for-sale-mn', 'community-alert'], ['/townhomes-for-sale-mn', 'community-alert'], ['/minnesota-homes-for-sale/duluth', 'mn-referral'], ['/barndominiums-for-sale-mn', 'community-alert'], ['/horse-property-for-sale-mn', 'community-alert'], ['/homes-with-in-law-suite-mn', 'community-alert'], ['/river-homes-for-sale-mn', 'community-alert'], ['/cheap-houses-for-sale-mn', 'community-alert'], ['/log-homes-for-sale-mn', 'community-alert'], ['/detached-townhomes-for-sale-mn', 'community-alert'], ['/down-payment-assistance-minnesota', 'first-time-buyer'], ['/real-estate-agents/burnsville-mn', 'community-contact'], ['/minneapolis-suburbs', 'compare'], ['/mid-century-modern-homes-for-sale', 'community-alert'], ['/historic-homes-for-sale', 'community-alert'], ['/golf-course-homes-for-sale-mn', 'community-alert'], ['/condo-buildings', 'community-alert'], ['/first-time-home-buyer-minnesota', 'first-time-buyer'],
    ['/selling/cost-to-sell-a-house-in-minnesota', 'seller-guide'], ['/buying/listing-status-meanings', 'buyer-guide'], ['/buying/veterans-and-military-home-buyers-minnesota', 'buyer-guide'], ['/downsizing/selling-a-house-in-probate-minnesota', 'downsizing'],
    // Guides and calculator added 2026-12-04.
    ['/selling/real-estate-commission-minnesota', 'seller-guide'], ['/buying/earnest-money-minnesota', 'buyer-guide'], ['/calculators/closing-costs', 'calc-buyer']]) {
    await step(`Form ${path}`, async () => {
      await p.goto(BASE + path, { waitUntil: 'domcontentloaded' });
      const f = form ? p.locator(`form[data-lead="${form}"]`).first() : p.locator('form[data-lead]').first();
      for (const n of ['firstName', 'lastName', 'email', 'phone', 'address', 'zip', 'message']) {
        const el = f.locator(`[name=${n}]`); if (await el.count()) await el.fill({ firstName: 'Test', lastName: 'Smoke', email: 'smoke@example.com', phone: '6125550100', address: '1 Main St', zip: '55044', message: 'test' }[n]);
      }
      for (const s of await f.locator('select').all()) await s.selectOption({ index: 1 }).catch(() => {});
      const before = leads.length; await f.locator('button[type=submit]').click(); await p.waitForTimeout(1500);
      ok(`Form ${path}`, leads.length > before, (await f.locator('.form__status').textContent().catch(() => '')).trim().slice(0, 60));
    });
  }
  // Free guides (Nov 26, 2026): the list links to a guide; its form (name, email, phone) sends a "free-guide" lead with
  // the guide's tag and then shows the PDF download, which must load.
  // Guide boxes (Nov 27, 2026): pages show the free guides that fit them; a box link opens that guide's form.
  await step('Free guide box on a page', async () => {
    await p.goto(BASE + '/sell', { waitUntil: 'domcontentloaded' });
    const links = await p.locator('.gpromo__list a').count();
    await p.locator('.gpromo__list a').first().click();
    await p.waitForSelector('form[data-lead="free-guide"]', { timeout: 10000 });
    ok('Free guide box on a page', links > 0, `${links} guides on /sell; opened ${new URL(p.url()).pathname}`);
  });
  await step('Free guide download', async () => {
    await p.goto(BASE + '/free-guides', { waitUntil: 'domcontentloaded' });
    await p.locator('.fg-list a').first().click();
    await p.waitForSelector('form[data-lead="free-guide"]', { timeout: 10000 });
    const f = p.locator('form[data-lead="free-guide"]');
    for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Smoke'], ['email', 'smoke@example.com'], ['phone', '6125550100']]) await f.locator(`[name=${n}]`).fill(v);
    const before = leads.length; await f.locator('button[type=submit]').click();
    await p.waitForSelector('[data-guide-done]:not([hidden])', { timeout: 10000 });
    const sent = leads.slice(before).find((l) => l.form === 'free-guide');
    if (!sent?.fields?.guide) throw new Error('the lead did not carry the guide name');
    const href = await p.locator('[data-guide-pdf]').getAttribute('href');
    const r = await p.request.get(new URL(href, BASE).href);
    // The file itself must be a PDF (Netlify labels it application/pdf; the local test server may not label it).
    const isPdf = (await r.body()).subarray(0, 5).toString() === '%PDF-';
    ok('Free guide download', r.ok() && isPdf, `lead tagged "${sent.fields.guide}"; ${href} ${r.status()}${isPdf ? ', a PDF' : ', not a PDF'}`);
  });
  // Luxury (Nov 30, 2026): the private valuation form on /luxury sends a "luxury-valuation" lead (tagged Luxury lead and
  // assigned to Colin or Brooke by src/lib/lead.mjs), and the market report and an area guide open with their numbers.
  await step('Luxury valuation form', async () => {
    await p.goto(BASE + '/luxury', { waitUntil: 'domcontentloaded' });
    const f = p.locator('form[data-lead="luxury-valuation"]');
    for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Smoke'], ['email', 'smoke@example.com'], ['phone', '6125550100'], ['address', '100 Test Lane, Edina, MN']]) await f.locator(`[name=${n}]`).fill(v);
    if (await f.locator('[name=smsConsent]').isChecked()) throw new Error('call/text box is pre-checked');
    const before = leads.length; await f.locator('button[type=submit]').click();
    for (let i = 0; i < 40 && !leads.slice(before).some((l) => l.form === 'luxury-valuation'); i++) await p.waitForTimeout(250);
    const sent = leads.slice(before).find((l) => l.form === 'luxury-valuation');
    if (!sent) throw new Error('no luxury-valuation lead was sent');
    const report = await p.request.get(BASE + '/luxury/market-report');
    const guide = await p.request.get(BASE + '/luxury/edina');
    const lake = await p.request.get(BASE + '/luxury/lakefront');
    if (!lake.ok()) throw new Error('/luxury/lakefront answered ' + lake.status());
    ok('Luxury valuation form', report.ok() && guide.ok(), `lead sent with ${sent.fields?.address ? 'the address' : 'no address'}; market report ${report.status()}, Edina guide ${guide.status()}`);
  });
  // Short sales & foreclosure section (Dec 2, 2026): the confidential form on /short-sales sends a "foreclosure" lead,
  // and the hub, a new guide and both homes-for-sale pages answer.
  await step('Short sale form', async () => {
    await p.goto(BASE + '/short-sales', { waitUntil: 'domcontentloaded' });
    const f = p.locator('form[data-lead="foreclosure"]');
    for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Smoke'], ['email', 'smoke@example.com'], ['phone', '6125550100']]) await f.locator(`[name=${n}]`).fill(v);
    await f.locator('[name=situation]').selectOption({ index: 6 });
    if (await f.locator('[name=smsConsent]').isChecked()) throw new Error('call/text box is pre-checked');
    const before = leads.length; await f.locator('button[type=submit]').click();
    for (let i = 0; i < 40 && !leads.slice(before).some((l) => l.form === 'foreclosure'); i++) await p.waitForTimeout(250);
    const sent = leads.slice(before).find((l) => l.form === 'foreclosure');
    if (!sent) throw new Error('no foreclosure lead was sent');
    const pages = {};
    for (const u of ['/foreclosure', '/foreclosure/redemption-period-minnesota', '/short-sales-for-sale-mn', '/foreclosures-for-sale-mn']) {
      const r = await p.request.get(BASE + u); if (!r.ok()) throw new Error(`${u} answered ${r.status()}`); pages[u] = r.status();
    }
    ok('Short sale form', true, `lead sent (${sent.fields?.situation || 'no situation'}); hub, redemption guide and both listing pages answer`);
  });
  // Open house sign-in (Jlopo, Nov 13, 2026): a tablet page for a team listing, no site menus, the lead goes to the host,
  // and the page forgets the visitor before the next one signs in.
  await step('Open house sign-in', async () => {
    const list = await (await p.request.get(BASE + '/feeds/team-listings.json')).json();
    const home = list.homes?.[0];
    if (!home) throw new Error('no team listings in /feeds/team-listings.json');
    const host = list.agents?.[0]?.slug;
    await p.goto(BASE + new URL(home.signIn).pathname + `?host=${host}`, { waitUntil: 'domcontentloaded' });
    if (await p.locator('header.nav').isVisible().catch(() => false)) throw new Error('the site menu shows on the tablet page');
    const f = p.locator('form[data-lead="open-house"]');
    for (const [n, v] of [['firstName', 'Test'], ['lastName', 'Smoke'], ['email', 'smoke@example.com'], ['phone', '6125550100']]) await f.locator(`[name=${n}]`).fill(v);
    await f.locator('[name=hasAgent]').selectOption('No');
    if (await f.locator('[name=smsConsent]').isChecked()) throw new Error('call/text box is pre-checked');
    await p.waitForTimeout(2600); // a person takes longer than the spam filter's 2.5 s
    const before = leads.length;
    await f.locator('button[type=submit]').click();
    await p.waitForSelector('[data-oh-thanks]:not([hidden])', { timeout: 10000 });
    const lead = leads[before];
    await p.waitForTimeout(600);
    const kept = await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('hhg-') && k !== 'hhg-analytics'));
    ok('Open house sign-in', !!lead && lead.form === 'open-house' && lead.fields.host === host && lead.fields.propMls === home.mls && kept.length === 0,
      `${home.street}: lead ${lead ? `${lead.form}, host ${lead.fields.host}, MLS ${lead.fields.propMls}` : 'not sent'}; remembered after: ${kept.join(', ') || 'nothing'}`);
  });
  // Buyer presentation (Jlopo, Nov 13, 2026): seven slides, the agent and buyer filled in from the link, real reviews.
  await step('Buyer presentation', async () => {
    const list = await (await p.request.get(BASE + '/feeds/team-listings.json')).json();
    const agent = list.agents?.[0];
    await p.goto(BASE + `/presentations/buyer?agent=${agent.slug}&for=Sam%20Test`, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => document.querySelector('[data-pres-for]')?.textContent?.includes('Sam Test'), null, { timeout: 10000 });
    const slides = await p.locator('.slide').count();
    const quotes = await p.locator('.quotes blockquote').count();
    const by = (await p.textContent('[data-pres-by]')) ?? '';
    ok('Buyer presentation', slides === 7 && quotes >= 1 && by.includes(agent.name), `${slides} slides, ${quotes} reviews, cover: ${by.slice(0, 60)}`);
  });
  await step('Net proceeds calculator', async () => {
    await p.goto(BASE + '/calculators/seller-net-proceeds', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500);
    const t = (await p.innerText('main')).match(/\$[\d,]{4,}/g) ?? [];
    ok('Net proceeds calculator', t.length > 2, `${t.length} dollar figures shown`);
  });
  await step('Closing cost calculator', async () => {
    await p.goto(BASE + '/calculators/closing-costs', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500);
    const before = (await p.textContent('#c-cash'))?.trim();
    await p.fill('#c-down', '20'); await p.waitForTimeout(300);
    const after = (await p.textContent('#c-cash'))?.trim();
    const tax = /registry tax/.test((await p.textContent('#c-rows')) ?? '');
    ok('Closing cost calculator', /^\$[\d,]{4,}$/.test(before ?? '') && after !== before && tax, `10% down: ${before}; 20% down: ${after}; registry tax row ${tax ? 'shown' : 'MISSING'}`);
  });
  await step('City page: budget table', async () => {
    // "What your budget buys" on city homes-for-sale pages (src/pages/homes-for-sale/[...path].astro, Dec 6, 2026).
    const r = await p.goto(BASE + '/homes-for-sale/minneapolis', { waitUntil: 'domcontentloaded' });
    const rows = await p.locator('[data-budget] tbody tr').count();
    const links = await p.locator('[data-budget] tbody a[href^="/homes-for-sale/minneapolis/"]').count();
    const count = Number(((await p.textContent('.facts dd').catch(() => '')) ?? '').replace(/\D/g, '')) || 0;
    if (count < 12) return ok('City page: budget table', r?.status() === 200, `only ${count} homes (sample data): table not expected`);
    // Most affordable homes (Dec 11, 2026): the 8 lowest-priced homes, cheapest first.
    const prices = (await p.locator('[data-affordable] .lcard__price').allTextContents()).map((s) => Number(s.replace(/\D/g, '')));
    const sorted = prices.length === 8 && prices.every((x, i) => x > 0 && (i === 0 || x >= prices[i - 1]));
    ok('City page: budget table', r?.status() === 200 && rows >= 3 && links >= 2 && sorted, `${count} homes, ${rows} price ranges, ${links} linked; most affordable: ${prices.length} homes${sorted ? ', cheapest first' : ' (NOT in price order)'}`);
  });
  await step('Market rankings', async () => {
    // Twin Cities rankings board (/market#rankings) and a city report's nearby-cities table and ranks (Dec 7, 2026).
    await p.goto(BASE + '/market', { waitUntil: 'domcontentloaded' });
    const boards = await p.locator('[data-rankings] .board').count();
    const items = await p.locator('[data-rankings] .board li a').count();
    await p.goto(BASE + '/market/plymouth', { waitUntil: 'domcontentloaded' });
    const near = await p.locator('[data-neighbors] tbody tr').count();
    const ranks = await p.locator('.ranks li').count();
    ok('Market rankings', boards >= 6 && items >= 40 && near >= 4 && ranks >= 4, `${boards} ranking lists (${items} cities listed); Plymouth: ${near} cities compared, ${ranks} ranks`);
  });
  await step('Review card', async () => {
    // Printable Google review card (src/pages/review-card.astro): four cards, each with a QR code to /review.
    const r = await p.goto(BASE + '/review-card', { waitUntil: 'domcontentloaded' });
    const qr = await p.locator('.rc__qr svg').count();
    // The short link itself is a Netlify redirect, so it only exists on the live site.
    let to = 'not checked (local build)';
    if (/huerkamphomes\.com/.test(BASE)) { const x = await fetch(BASE + '/review', { redirect: 'manual' }).catch(() => null); to = x?.headers.get('location') ?? `no redirect (${x?.status})`; }
    ok('Review card', r?.status() === 200 && qr === 4 && (/not checked/.test(to) || /writereview\?placeid=/.test(to)), `status ${r?.status()}, ${qr} QR codes; /review → ${to}`);
  });
  await step('Minnesota MLS listings page', async () => {
    // /minnesota-mls-listings (Dec 8, 2026): counts by type and city, this week's new listings, the not-an-MLS notice.
    const r = await p.goto(BASE + '/minnesota-mls-listings', { waitUntil: 'domcontentloaded' });
    const rows = await p.locator('table.data tbody tr').count();
    const notice = /is not a Multiple Listing Service/.test((await p.textContent('main')) ?? '');
    ok('Minnesota MLS listings page', r?.status() === 200 && rows >= 3 && notice, `status ${r?.status()}, ${rows} table rows, not-an-MLS notice ${notice ? 'shown' : 'MISSING'}`);
  });
  await step('Property tax estimator', async () => {
    // County property tax pages (src/pages/property-taxes/[county].astro, Dec 8, 2026): value x the city's tax-to-value ratio.
    await p.goto(BASE + '/property-taxes/hennepin-county-mn', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(800);
    const before = (await p.textContent('[data-pt-year]'))?.trim();
    await p.fill('#pt-value', '600000'); await p.waitForTimeout(200);
    const after = (await p.textContent('[data-pt-year]'))?.trim();
    const cities = await p.locator('#pt-city option').count();
    const levy2027 = await p.locator('[data-levy-2027]').count(); // the 2027 county levy section (Dec 10, 2026)
    ok('Property tax estimator', /^\$[\d,]{3,}$/.test(before ?? '') && after !== before && cities >= 3 && levy2027 === 1, `$400,000: ${before}/yr; $600,000: ${after}/yr; ${cities} choices; 2027 levy section ${levy2027 ? 'shown' : 'MISSING'}`);
  });
  await step('Luxury: most expensive and Summit Avenue pages', async () => {
    // /most-expensive-homes-for-sale-minnesota and /summit-avenue-st-paul (Dec 9, 2026).
    const r1 = await p.goto(BASE + '/most-expensive-homes-for-sale-minnesota', { waitUntil: 'domcontentloaded' });
    const t1 = (await p.textContent('main')) ?? '';
    const r2 = await p.goto(BASE + '/summit-avenue-st-paul', { waitUntil: 'domcontentloaded' });
    const t2 = (await p.textContent('main')) ?? '';
    // /minneapolis-penthouses-for-sale (Dec 9, 2026) and the Lake Minnetonka by-town table (shown when 8+ homes are listed).
    const r3 = await p.goto(BASE + '/minneapolis-penthouses-for-sale', { waitUntil: 'domcontentloaded' });
    const h3 = (await p.textContent('h1')) ?? '';
    const r4 = await p.goto(BASE + '/lake-homes/lake-minnetonka', { waitUntil: 'domcontentloaded' });
    const onLake = await p.locator('#on-the-lake .lcards > li').count();
    const towns = await p.locator('table[data-lake-towns] tbody tr').count();
    // /lake-minnetonka-bays (Dec 10, 2026): the 15 DNR basins in the table and the map.
    const r5 = await p.goto(BASE + '/lake-minnetonka-bays', { waitUntil: 'domcontentloaded' });
    const bayRows = await p.locator('table[data-bays] tbody tr').count();
    const bayMap = await p.locator('[data-map]').count();
    ok('Luxury: most expensive and Summit Avenue pages', r1?.status() === 200 && /most expensive home for sale/i.test(t1) && r2?.status() === 200 && /James J\. Hill House/.test(t2) && /1006 Summit/.test(t2)
      && r3?.status() === 200 && /penthouses/i.test(h3) && r4?.status() === 200 && (onLake < 8 || towns >= 1) && r5?.status() === 200 && bayRows === 15 && bayMap === 1,
      `most expensive: ${r1?.status()}, Summit Avenue: ${r2?.status()}, penthouses: ${r3?.status()}, Lake Minnetonka: ${onLake} homes shown, ${towns} towns in the table; bays: ${r5?.status()}, ${bayRows} basins, map ${bayMap ? 'shown' : 'MISSING'}`);
  });
  // Town history-and-buying guides (Dec 11, 2026) are linked from the town's luxury and homes-for-sale pages.
  await step('Town guide links', async () => {
    const out = [];
    for (const path of ['/luxury/wayzata', '/homes-for-sale/wayzata', '/homes-for-sale/minneapolis/kenwood']) {
      const res = await p.goto(BASE + path, { waitUntil: 'domcontentloaded' });
      // A neighborhood page exists only while it has homes for sale (the sample build may have none there).
      if (path.split('/').length > 3 && res?.status() === 404) { out.push(`${path}: no page (200)`); continue; }
      const href = await p.getAttribute('[data-town-guide] a, a[data-town-guide]', 'href').catch(() => null);
      const r = href ? await p.request.get(BASE + href) : null;
      out.push(`${path}: ${href ? `${href} (${r.status()})` : 'MISSING'}`);
    }
    ok('Town guide links', out.every((x) => /\(200\)/.test(x)), out.join('; '));
  });
  await step('Monthly updates: luxury towns and big lakes', async () => {
    // MonthlyUpdate on /luxury/<town> (50 towns, Dec 9, 2026) and the Lake Minnetonka, White Bear Lake and Prior Lake pages.
    // Where a page has its sales snapshot, the monthly update must be there too (a build without sales data has neither).
    const out = [];
    let bad = false;
    for (const [path, snapSel] of [['/luxury/edina', '#lxa-sales'], ['/luxury/victoria', '#lxa-sales'], ['/luxury/deephaven', '#lxa-sales'], ['/lake-homes/lake-minnetonka', '#sales-title'], ['/lake-homes/white-bear-lake', '#sales-title'], ['/lake-homes/lower-prior-lake', '#sales-title']]) {
      // 'load', not 'domcontentloaded': Firefox aborts the next goto (NS_BINDING_ABORTED) while a lake page's map is still loading.
      const r = await p.goto(BASE + path, { waitUntil: 'load' });
      const snap = await p.locator(snapSel).count();
      const mu = await p.locator('[data-monthly-update]').count();
      const rows = mu ? await p.locator('[data-monthly-update] tbody tr').count() : 0;
      if (r?.status() !== 200 || (snap && (!mu || rows !== 12))) bad = true;
      out.push(`${path}: ${r?.status()}, ${mu ? `update ${await p.getAttribute('[data-monthly-update]', 'data-monthly-update')} (${rows} months)` : snap ? 'update MISSING' : 'no sales data'}`);
    }
    ok('Monthly updates: luxury towns and big lakes', !bad, out.join('; '));
  });
  await step('Old listing link', async () => {
    // A /homes/<address>-<MLS #> page that no longer exists (src/pages/404.astro → /listings/property?gone=).
    const r = await p.goto(BASE + '/homes/1-test-street-burnsville-mn-55337-0000001', { waitUntil: 'domcontentloaded' });
    await p.waitForURL(/\/listings\/property\?/, { timeout: 15000 }).catch(() => {});
    await p.waitForFunction(() => /no longer for sale|Sold:/.test(document.querySelector('main')?.textContent ?? ''), null, { timeout: 15000 }).catch(() => {});
    const t = (await p.textContent('main')) ?? '';
    const city = await p.locator('main a[href="/homes-for-sale/burnsville"]').count();
    ok('Old listing link', r?.status() === 404 && /no longer for sale/.test(t) && city > 0, `status ${r?.status()}, ${p.url().replace(BASE, '')}, message ${/no longer for sale/.test(t) ? 'shown' : 'MISSING'}, Burnsville link ${city ? 'shown' : 'MISSING'}`);
  });
  await step('Pages kept after homes sell', async () => {
    // Subdivision and new-construction pages stay up when their homes sell (src/lib/page-registry.mjs).
    await p.goto(BASE + '/new-construction', { waitUntil: 'domcontentloaded' });
    const quiet = p.locator('.city:has(h2:text("Sold-out")) a');
    const n = await quiet.count();
    if (!n) return ok('Pages kept after homes sell', true, 'no sold-out developments right now');
    const href = await quiet.first().getAttribute('href');
    const r = await p.goto(BASE + href, { waitUntil: 'domcontentloaded' });
    const h1 = (await p.textContent('h1')) ?? '';
    const form = await p.locator('form[data-lead="new-construction"]').count();
    ok('Pages kept after homes sell', r?.status() === 200 && /homes for sale/.test(h1) && form === 1, `${n} kept development pages; ${href}: status ${r?.status()}, "${h1.trim()}", form ${form ? 'shown' : 'MISSING'}`);
  });
  await step('Selling and buying guide hubs', async () => {
    const counts = [];
    for (const path of ['/selling', '/buying']) {
      await p.goto(BASE + path, { waitUntil: 'domcontentloaded' });
      counts.push(await p.locator('.cards a').count());
    }
    ok('Selling and buying guide hubs', counts[0] >= 40 && counts[1] >= 60, `${counts[0]} selling guides, ${counts[1]} buying guides listed`);
  });
  await step('Mortgage calculator', async () => {
    await p.goto(BASE + '/calculators/mortgage', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500);
    const before = (await p.textContent('#m-total'))?.trim();
    await p.fill('#m-down', '5'); await p.waitForTimeout(300);
    const after = (await p.textContent('#m-total'))?.trim();
    ok('Mortgage calculator', /^\$[\d,]{3,}$/.test(before ?? '') && before !== '$0' && after !== before, `20% down: ${before}/mo; 5% down: ${after}/mo`);
  });
  await step('Mobile menu', async () => {
    const pc = await b.newContext(PHONE); const m = await pc.newPage();
    await m.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const btn = m.locator('button[aria-controls], .menu-toggle, [data-menu-toggle]').first();
    await btn.click(); await m.waitForTimeout(500);
    const vis = await m.locator('nav a:visible').count();
    ok('Mobile menu', vis > 5, `${vis} menu links visible`); await pc.close();
  });
  await step('Open houses page', async () => {
    const r = await p.goto(BASE + '/open-houses', { waitUntil: 'domcontentloaded' });
    ok('Open houses page', r.status() === 200, `${await p.$$eval('.lcard', (e) => e.length)} homes`);
  });
  await step('Videos page', async () => {
    const r = await p.goto(BASE + '/videos', { waitUntil: 'domcontentloaded' });
    ok('Videos page', r.status() === 200, `${await p.$$eval('a[href*="youtube"], [data-video], .vcard', (e) => e.length)} video links`);
  });
  if (LOCAL) skip('Alert email "See photos & details" link', 'needs the live site'); else await step('Alert email "See photos & details" link', async () => {
    const a = await (await fetch(BASE + '/api/search?sort=new', { headers: { 'x-idx-eula': 'agreed' } })).json();
    const mls = a.results?.[0]?.mls;
    await p.goto(`${BASE}/listings/property?mlsNumber=${mls}&boardId=187`, { waitUntil: 'domcontentloaded' });
    await p.waitForURL(/\/homes\//, { timeout: 15000 });
    ok('Alert email "See photos & details" link', true, `MLS ${mls} opened ${p.url().replace(BASE, '')}`);
  });
  // "Use my current location" opens a map of the 3 miles around you; checked on a big desktop screen and a phone,
  // since a blank map there was reported (Nov 8, 2026). The map must draw, with its zoom buttons, and no empty boxes.
  for (const [label, opts] of [['big desktop', { viewport: { width: 2000, height: 740 } }], ['phone', PHONE]]) {
    await step(`Near-me map (${label})`, async () => {
      const mc = await b.newContext(opts);
      await mc.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
      await mc.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
      const m = await mc.newPage();
      m.on('pageerror', (e) => errors.push(`${m.url()} :: ${e.message.slice(0, 120)}`));
      await m.goto(BASE + '/home-search?bbox=-93.4142,44.5220,-93.2458,44.6080&view=map', { waitUntil: 'domcontentloaded' });
      await m.waitForSelector('.maplibregl-ctrl-zoom-in, .leaflet-control-zoom-in, .hs-mapfail', { state: 'visible', timeout: 25000 });
      const fail = await m.locator('.hs-mapfail').count();
      const loaded = await m.waitForFunction(() => (document.querySelector('.maplibregl-canvas')?.width ?? 0) > 0 || !!document.querySelector('.leaflet-tile-loaded'), null, { timeout: 15000 }).then(() => true, () => false);
      const which = await m.locator('.leaflet-container').count() ? 'backup map' : 'main map';
      const emptyBoxes = await m.$$eval('.hs-addr, .hs-panel [role=alert]', (els) => els.filter((e) => e.offsetParent && !e.textContent.trim() && e.getBoundingClientRect().height > 20).length);
      ok(`Near-me map (${label})`, loaded && !fail && !emptyBoxes, `${which}, ${await m.$$eval('[data-results] .lcard', (e) => e.length)} homes listed${emptyBoxes ? `, ${emptyBoxes} empty box(es) showing` : ''}${fail ? ', map failed message shown' : ''}`);
      await mc.close();
    });
  }
  // "Use my current location" on the home page: the search page must open right away (under 3 s, while the browser
  // finds the location) and then show homes near that spot (Lakeville here).
  // Meta Pixel (live domain only): the page view and, after a sent home value request, the Lead event are sent
  // (answered by the guard after launch, so they never reach Meta).
  if (LOCAL) skip('Meta Pixel', 'runs only on huerkamphomes.com'); else await step('Meta Pixel', async () => {
    // Meta ignores browsers that call themselves HeadlessChrome, so this one presents as ordinary Chrome.
    const c4 = await b.newContext({ viewport: { width: 1366, height: 900 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
    await c4.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    const hits = [];
    const ids = [];
    // Meta's script sends some events in the web address and others as a form POST (since about Nov 26, 2026), so both
    // are read.
    c4.on('request', (r) => {
      const u = r.url(); if (!/facebook\.com\/tr/.test(u)) return;
      const q = new URL(u).searchParams;
      const body = r.postData() ?? '';
      const field = (n) => q.get(n) ?? (body.match(new RegExp(`name="${n.replace(/[[\]]/g, '\\$&')}"\\r?\\n\\r?\\n([^\\r\\n]*)`)) ?? [])[1] ?? null;
      const ev = field('ev'); hits.push(ev);
      if (ev === 'ViewContent' && field('cd[content_ids]')) ids.push(field('cd[content_ids]'));
    });
    const m = await c4.newPage();
    // 'domcontentloaded', not 'load': 'load' also waits for Meta's own script, which sometimes answers the test machine
    // slowly (two 30 s timeouts on Nov 12, 2026); the loops below wait for the events themselves.
    await m.goto(BASE + '/sell', { waitUntil: 'domcontentloaded' });
    for (let t = 0; t < 20 && !hits.includes('PageView'); t++) await m.waitForTimeout(500);
    await m.evaluate(() => window.dispatchEvent(new CustomEvent('lead-sent', { detail: { form: 'home-value', fields: {} } })));
    for (let t = 0; t < 12 && !hits.includes('Lead'); t++) await m.waitForTimeout(500);
    // Retargeting (Nov 11, 2026): a home page sends ViewContent with the home's MLS number as the catalog id.
    await m.goto(BASE + '/homes-for-sale/minneapolis', { waitUntil: 'domcontentloaded' });
    const href = await m.getAttribute('a[href^="/homes/"]:not([href^="/homes/listing"])', 'href').catch(() => null);
    if (href) await m.goto(BASE + href, { waitUntil: 'domcontentloaded' });
    for (let t = 0; href && t < 20 && !ids.length; t++) await m.waitForTimeout(500);
    const feed = await m.request.get(BASE + '/feeds/meta-home-listings.csv');
    const csv = feed.ok() ? await feed.text() : '';
    ok('Meta Pixel', hits.includes('PageView') && hits.includes('Lead') && (!href || ids.length > 0) && csv.startsWith('home_listing_id,') && feed.headers()['x-robots-tag'] === 'noindex',
      `events sent: ${hits.join(', ') || 'none'}; home viewed: ${ids.join(', ') || 'none'}; catalog feed: ${csv ? `${csv.trim().split('\n').length - 1} team listings` : `HTTP ${feed.status()}`}`);
    await c4.close();
  });
  await step('Use my current location', async () => {
    const c3 = await b.newContext({ viewport: { width: 1366, height: 900 }, geolocation: { latitude: 44.6497, longitude: -93.2427 }, permissions: ['geolocation'] });
    await c3.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    await c3.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    const m = await c3.newPage();
    await m.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await m.click('#hsrch-q'); await m.waitForTimeout(300);
    const t0 = Date.now();
    await m.locator('text=Use my current location').first().click();
    await m.waitForURL(/home-search/, { timeout: 10000, waitUntil: 'domcontentloaded' }); // when the page is showing, not when every image has loaded
    const opened = Date.now() - t0;
    await m.waitForFunction(() => document.querySelector('[data-h1]')?.textContent?.includes('near you'), null, { timeout: 20000 });
    const n = await m.$$eval('[data-results] .lcard', (e) => e.length);
    // The map must zoom in to the spot and mark it (it once stayed on the whole metro).
    const zoomed = await m.waitForFunction(() => { const h = window.__hsMap; return h && h.map.getZoom() >= 11 && !!document.querySelector('.hs-here'); }, null, { timeout: 15000 }).then(() => true, () => false);
    const z = await m.evaluate(() => window.__hsMap?.map.getZoom().toFixed(1));
    ok('Use my current location', opened < 3000 && n > 0 && zoomed, `search page opened in ${(opened / 1000).toFixed(1)} s, ${n} homes near the spot, map zoom ${z}${zoomed ? ' with the you-are-here dot' : ' (did not zoom in to the spot)'}`);
    // The map's own locate button, starting from a city search somewhere else.
    await m.goto(BASE + '/home-search?place=edina&view=map', { waitUntil: 'domcontentloaded' });
    await m.waitForFunction(() => !!window.__hsMap, null, { timeout: 25000 });
    await m.waitForSelector('[data-results] .lcard', { timeout: 20000 });
    await m.click('[data-locate]');
    const moved = await m.waitForFunction(() => document.querySelector('[data-h1]')?.textContent?.includes('near you') && !!document.querySelector('.hs-here'), null, { timeout: 20000 }).then(() => true, () => false);
    ok('Map: use my location button', moved, moved ? 'searched near the spot and marked it' : 'did not move to the spot');
    await c3.close();
  });
  // A browser with 3D graphics (WebGL) turned off gets the backup flat map (src/scripts/search-map-flat.ts), with pins.
  if (BROWSER !== 'chromium') skip('Map without 3D graphics', 'Chrome-only switch'); else await step('Map without 3D graphics', async () => {
    const b2 = await pw.chromium.launch({ args: ['--disable-webgl', '--disable-3d-apis'] });
    // Never send our own test visits to Meta Pixel or Google Analytics: their hits are answered here and go nowhere
  // (until Nov 10, 2026 every check run showed up in Google Analytics as ~60 visitors).
    { const nc = b2.newContext.bind(b2); b2.newContext = async (o) => { const c = await nc(o); await c.route(/facebook\.com\/tr|google-analytics\.com\/g\/collect|analytics\.google\.com\/g\/collect/, (r) => r.fulfill({ status: 200, body: "" })); await c.addInitScript(() => { try { if (localStorage.getItem("hhg-resume-test") !== "1") sessionStorage.setItem("hhg-resumed", "1"); if (localStorage.getItem("hhg-nudge-test") !== "1") sessionStorage.setItem("hhg-ss-nudged", "1"); } catch {} }); return c; }; }
    const c2 = await b2.newContext({ viewport: { width: 1366, height: 900 } });
    await c2.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    await c2.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' })); // don't count our own test as a visitor error
    const m = await c2.newPage();
    await m.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
    await m.waitForSelector('.leaflet-tile-loaded', { timeout: 25000 });
    await m.waitForFunction(() => document.querySelectorAll('[data-results] .lcard').length > 0, null, { timeout: 20000 });
    ok('Map without 3D graphics', !(await m.locator('.hs-mapfail').count()), `flat map with ${await m.locator('.leaflet-tile-loaded').count()} map tiles`);
    // The flat map's own layers once covered our map buttons (Firefox and Safari use it more often).
    const blocked = [];
    for (const [sel, name] of [['[data-remove-boundary]', 'Remove boundary'], ['[data-draw]', 'Draw boundary'], ['[data-locate]', 'Use my location']]) {
      await m.locator(sel).click({ timeout: 5000, trial: true }).catch(() => blocked.push(name));
    }
    ok('Flat map: buttons can be clicked', !blocked.length, blocked.length ? `covered by the map: ${blocked.join(', ')}` : 'Remove boundary, Draw boundary, Use my location');
    await b2.close();
  });
  // Pointing at a home on the map makes it bigger and clicking opens its photo card (src/scripts/map-card.ts), on whichever map this
  // browser gets (main or backup). Finds a pin on screen through the map object the page exposes for tests.
  await step('Map hover preview', async () => {
    await p.setViewportSize({ width: 1366, height: 900 });
    await p.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => !!window.__hsMap, null, { timeout: 25000 });
    await p.waitForSelector('[data-results] .lcard', { timeout: 20000 });
    await p.waitForTimeout(2500); // pins drawn and the map settled
    // The map can still be moving into place on a slow machine, so find the pin again and retry up to three times.
    const find = () => p.evaluate(() => {
      const { kind, map } = window.__hsMap;
      const box = map.getContainer().getBoundingClientRect();
      if (kind === 'main') {
        const f = map.queryRenderedFeatures({ layers: ['homes', 'homes-tags'].filter((l) => map.getLayer(l)) })[0];
        if (!f) return null;
        const q = map.project(f.geometry.coordinates);
        return { x: box.left + q.x, y: box.top + q.y, kind };
      }
      const m = [...map.__bySlug.values()].find((x) => map.getBounds().contains(x.getLatLng()));
      if (!m) return null;
      const r = m.getElement?.()?.getBoundingClientRect(); // the pin as drawn on screen, when drawn as its own shape
      if (r && r.width) return { x: r.left + r.width / 2, y: r.top + r.height / 2, kind };
      const q = map.latLngToContainerPoint(m.getLatLng());
      return { x: box.left + q.x, y: box.top + q.y, kind };
    });
    // Pointing at a home makes it 50% bigger, with no preview (Jason, Nov 9, 2026); clicking opens the photo card, whose
    // arrows show only while the pointer is over the photo.
    const bigger = () => p.evaluate(() => {
      const { kind, map } = window.__hsMap;
      if (kind === 'main') return ['homes-hover', 'homes-tags-hover'].some((l) => /"[a-z0-9-]{6,}"/.test(JSON.stringify(map.getFilter(l) ?? '')));
      return [...map.__bySlug.values()].some((m) => m.getRadius() > 6);
    });
    let pt = null, big = false;
    for (let t = 0; t < 3 && !big; t++) {
      if (t) { await p.mouse.move(5, 5); await p.waitForTimeout(1500); }
      pt = await find();
      if (!pt) continue;
      await p.mouse.move(pt.x - 30, pt.y - 30); await p.mouse.move(pt.x, pt.y, { steps: 5 });
      // The backup map (Leaflet) skips mouse moves that come within ~32 ms of the last one it handled, so the last of
      // five quick test moves, the one onto the dot, was sometimes dropped (Firefox, Dec 1-3, 2026; 3 in 12 by hand).
      // A real pointer keeps moving; one more small move after a pause does the same.
      await p.waitForTimeout(80); await p.mouse.move(pt.x + 1, pt.y);
      await p.waitForTimeout(400);
      big = await bigger();
    }
    if (!pt) throw new Error('no home pin visible on the map');
    if (!big) throw new Error(`the home under the mouse did not get bigger after 3 tries (${pt.kind} map)`);
    if (await p.locator('.hs-peek:visible').count()) throw new Error('a hover preview appeared; it should open only on click');
    await p.mouse.click(pt.x, pt.y);
    await p.waitForSelector('.hs-pop-card', { state: 'visible', timeout: 5000 });
    const card = await p.$eval('.hs-pop-card', (e) => ({ text: e.textContent.replace(/\s+/g, ' ').trim(), photo: !!e.querySelector('.hs-pop-card__photo img') || /coming soon/i.test(e.textContent) }));
    let arrows = 'one photo';
    const next = p.locator('.hs-mappop__next').first();
    if (await next.count()) {
      const op = () => next.evaluate((e) => getComputedStyle(e).opacity);
      await p.mouse.move(5, 5); await p.waitForTimeout(300);
      const hidden = await op();
      const ph = await p.locator('.hs-pop-card:visible .hs-pop-card__photo').first().boundingBox();
      await p.mouse.move(ph.x + ph.width / 2, ph.y + ph.height / 2); await p.waitForTimeout(400);
      const shown = await op();
      if (!(Number(hidden) < 0.1 && Number(shown) > 0.9)) throw new Error(`photo arrows should show only over the photo (opacity away ${hidden}, over ${shown})`);
      arrows = 'arrows on hover';
    }
    ok('Map hover preview', card.photo && /\$|Auction/.test(card.text) && /courtesy of/i.test(card.text), `${pt.kind} map: dot grew; card: ${card.text.slice(0, 70)}; ${arrows}`);
  });
  // On a phone, tapping a home's dot opens the full card (not the mouse-only preview), and tapping its photo opens the
  // home. Reported Nov 9, 2026: on an iPhone the tap showed the preview, which couldn't be tapped.
  await step('Phone map: tap a home, then its photo', async () => {
    const mc = await b.newContext(PHONE);
    await mc.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    await mc.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    const m = await mc.newPage();
    m.on('pageerror', (e) => errors.push(`${m.url()} :: ${e.message.slice(0, 120)}`));
    try {
      await m.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
      await m.waitForFunction(() => !!window.__hsMap, null, { timeout: 25000 });
      await m.waitForSelector('[data-results] .lcard', { state: 'attached', timeout: 20000 }); // the list is hidden in map view on phones
      await m.waitForTimeout(2500);
      const tap = (x, y) => (PHONE.hasTouch ? m.touchscreen.tap(x, y) : m.mouse.click(x, y));
      let card = false, kind = '';
      for (let t = 0; t < 3 && !card; t++) {
        const pt = await m.evaluate(() => {
          const { kind, map } = window.__hsMap;
          const box = map.getContainer().getBoundingClientRect();
          if (kind === 'main') {
            // The home nearest the middle of the map, as a person would tap: a home at the very edge opens a card that
            // hangs partly off the screen (Firefox, Nov 18: the arrow was off-screen), which is the map's normal behavior.
            const fs = map.queryRenderedFeatures({ layers: ['homes', 'homes-tags'].filter((l) => map.getLayer(l)) });
            if (!fs.length) return null;
            const c = { x: box.width / 2, y: box.height / 2 };
            const q = fs.map((f) => map.project(f.geometry.coordinates)).sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0];
            return { x: box.left + q.x, y: box.top + q.y, kind };
          }
          // Backup map (Firefox on GitHub has no 3D graphics): a home a person can see, with room for its card. Until
          // Nov 18 this took the first home inside the map's bounds, which could sit just off the screen (x 399 on a
          // 390 px screen), so its card hung off the edge.
          const vw = Math.min(box.width, innerWidth - box.left), c = { x: vw / 2, y: box.height / 2 };
          const all = [...map.__bySlug.values()].map((mk) => ({ mk, p: map.latLngToContainerPoint(mk.getLatLng()) })).filter(({ p }) => p.x >= 20 && p.x <= vw - 20 && p.y >= 40 && p.y <= box.height - 40)
            .sort((a, b) => Math.hypot(a.p.x - c.x, a.p.y - c.y) - Math.hypot(b.p.x - c.x, b.p.y - c.y));
          const mk = (all.find(({ p }) => p.x >= 135 && p.x <= vw - 135 && p.y >= 280) ?? all[0])?.mk;
          if (!mk) return null;
          const q = map.latLngToContainerPoint(mk.getLatLng());
          return { x: box.left + q.x, y: box.top + q.y, kind };
        });
        if (!pt) { await m.waitForTimeout(1500); continue; }
        kind = pt.kind;
        await tap(pt.x, pt.y);
        card = await m.waitForSelector('.hs-pop-card', { state: 'visible', timeout: 4000 }).then(() => true, () => false);
      }
      if (!card) throw new Error(`tapping a home's dot didn't open its card (${kind} map; preview shown instead: ${await m.locator('.hs-peek:visible').count() > 0})`);
      // Photo arrows: the next arrow shows the home's second photo (when the build wrote its photo list).
      let photos = 'one photo';
      const next = m.locator('.hs-mappop__next:visible').first();
      if (await next.count()) {
        const before = await m.locator('.hs-pop-card:visible .hs-pop-card__photo img').first().getAttribute('src');
        const nb = await next.boundingBox();
        // What sits under the arrow when it's pressed (Firefox failed here on Nov 18 while Chrome passed): report it.
        const under = await m.evaluate(([x, y]) => {
          const e = document.elementFromPoint(x, y);
          const r = (s) => { const el = document.querySelector(s); if (!el) return '-'; const b = el.getBoundingClientRect(); return `${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.width)}x${Math.round(b.height)}`; };
          const what = e ? `${e.tagName.toLowerCase()}.${String(e.className).split(' ').join('.')}`.slice(0, 50) : 'nothing';
          return `${what}; tap ${Math.round(x)},${Math.round(y)}; window ${innerWidth}x${innerHeight} scroll ${scrollX},${scrollY} page ${document.documentElement.scrollWidth}x${document.documentElement.scrollHeight}; map ${r('.maplibregl-map, .leaflet-container')}; card ${r('.hs-pop-card')}; arrow ${r('.hs-mappop__next')}`;
        }, [nb.x + nb.width / 2, nb.y + nb.height / 2]);
        await tap(nb.x + nb.width / 2, nb.y + nb.height / 2);
        // The first press fetches the home's photo list, so allow a few seconds for the photo to change.
        await m.waitForFunction((b) => { const i = document.querySelector('.hs-pop-card .hs-pop-card__photo img'); return !i || i.getAttribute('src') !== b || !document.querySelector('.hs-mappop__next'); }, before, { timeout: 5000 }).catch(() => {});
        const after = await m.locator('.hs-pop-card:visible .hs-pop-card__photo img').first().getAttribute('src').catch(() => before);
        if (!m.url().includes('/home-search')) throw new Error('the photo arrow opened a page instead of showing the next photo');
        const gone = !(await m.locator('.hs-mappop__next:visible').count());
        if (after === before && !gone) throw new Error(`the photo arrow did not change the photo (under the arrow: ${under}; count shown: ${await m.locator('.hs-mappop__count:visible').count() > 0})`);
        photos = after !== before ? `arrow showed ${(await m.textContent('.hs-mappop__count').catch(() => '')).trim() || 'the next photo'}` : 'no photo list for this home';
      }
      const img = await m.locator('.hs-pop-card:visible .hs-pop-card__photo').first().boundingBox();
      await tap(img.x + img.width / 2, img.y + img.height / 2);
      await m.waitForURL(/\/homes\//, { timeout: 15000 });
      ok('Phone map: tap a home, then its photo', true, `${kind} map, ${photos}: opened ${new URL(m.url()).pathname.slice(0, 70)}`);
    } finally { await mc.close(); }
  });
  // Phones: a "Map" button at the top of the list opens the map (Jason, Nov 27, 2026).
  await step('Phone list: Map button at the top', async () => {
    const mc = await b.newContext(PHONE);
    await mc.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    await mc.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    const m = await mc.newPage();
    try {
      await m.goto(BASE + '/home-search?place=lakeville', { waitUntil: 'domcontentloaded' });
      if (await m.evaluate(() => document.querySelector('.hs')?.classList.contains('is-map'))) await m.locator('[data-sheet]').click();
      const btn = m.locator('[data-map-inline]');
      await btn.waitFor({ state: 'visible', timeout: 15000 });
      if (await m.locator('[data-toggle]').isVisible()) throw new Error('the floating Map button is showing again (Jason asked to remove it, Nov 27)');
      await btn.click();
      await m.waitForFunction(() => document.querySelector('.hs')?.classList.contains('is-map'), null, { timeout: 5000 });
      ok('Phone list: Map button at the top', true, 'no floating Map button; tapped "Map"; the map opened');
    } finally { await mc.close(); }
  });
  // What visitors' browsers hit in the last 7 days (netlify/functions/client-error.mjs).
  // Phone search, app-style (Nov 17, 2026): top bar with filters button, full-screen map, "homes for sale" sheet that
  // opens the list, floating Save search, tab bar; the site header is hidden on this page on phones.
  await step('Phone search layout', async () => {
    const pc = await b.newContext({ ...PHONE });
    await pc.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); } catch {} });
    await pc.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    const m = await pc.newPage();
    try {
      await m.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
      await m.waitForFunction(() => !!window.__hsMap, null, { timeout: 25000 });
      const st = await m.evaluate(() => {
        const vis = (q) => { const e = document.querySelector(q); if (!e) return false; const r = e.getBoundingClientRect(); return getComputedStyle(e).display !== 'none' && r.width > 0 && r.height > 0; };
        const mapH = document.querySelector('.hs-map').getBoundingClientRect().height;
        return { header: vis('header.nav'), tabs: vis('.hs-tabs'), sheet: vis('.hs-sheet'), save: vis('.hs-save'), filters: vis('[data-filters]'), sheetText: document.querySelector('[data-sheet-count]')?.textContent ?? '', mapShare: mapH / innerHeight };
      });
      if (st.header) throw new Error('the site header still shows above the phone search');
      if (!st.tabs || !st.sheet || !st.save || !st.filters) throw new Error(`missing: ${['tabs', 'sheet', 'save', 'filters'].filter((k) => !st[k]).join(', ')}`);
      if (st.mapShare < .6) throw new Error(`the map fills only ${Math.round(st.mapShare * 100)}% of the screen`);
      await m.click('[data-filters]');
      await m.waitForSelector('[data-filters-done]', { state: 'visible', timeout: 4000 });
      await m.click('[data-filters-done]');
      await m.waitForSelector('[data-filters-done]', { state: 'hidden', timeout: 4000 });
      await m.click('[data-sheet]');
      await m.waitForSelector('[data-results] .lcard', { state: 'visible', timeout: 10000 });
      if (m.url().includes('view=map')) throw new Error('tapping the sheet did not open the list');
      ok('Phone search layout', true, `map ${Math.round(st.mapShare * 100)}% of the screen; sheet "${st.sheetText.trim()}"; filters open and close; sheet opens the list`);
    } finally { await pc.close(); }
  });
  // The "Save this search" nudge: a first-time visitor sees it within 15 seconds; it opens the alert form. (Every other
  // step marks it as already shown, so it can't land on top of what they tap.)
  await step('Map search: save-search nudge', async () => {
    const nc = await b.newContext({ ...PHONE });
    await nc.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); localStorage.setItem('hhg-nudge-test', '1'); sessionStorage.removeItem('hhg-ss-nudged'); } catch {} });
    await nc.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    try {
      const np = await nc.newPage();
      const t0 = Date.now();
      await np.goto(BASE + '/home-search?place=burnsville', { waitUntil: 'domcontentloaded' });
      await np.waitForSelector('.ss-nudge:not([hidden])', { state: 'visible', timeout: 25000 });
      const secs = Math.round((Date.now() - t0) / 1000);
      await np.click('.ss-nudge__go');
      await np.waitForSelector('dialog.ss-dlg[open] form[data-lead="community-alert"]', { timeout: 5000 });
      if (!(await np.isHidden('.ss-nudge'))) throw new Error('the nudge stayed on screen after opening the form');
      ok('Map search: save-search nudge', true, `showed after ${secs}s; opens the alert form`);
    } finally { await nc.close(); }
  });
  // Pick up where you left off: on a phone, coming back to the home page goes to the last page (here, a map search).
  await step('Phone: back where you left off', async () => {
    const pc = await b.newContext({ ...PHONE });
    await pc.addInitScript(() => { try { sessionStorage.setItem('idx-eula', '1'); localStorage.setItem('hhg-resume-test', '1'); } catch {} });
    await pc.route('**/api/client-error', (r) => r.fulfill({ status: 202, body: '{}' }));
    try {
      const p1 = await pc.newPage();
      await p1.goto(BASE + '/home-search?place=lakeville&view=map', { waitUntil: 'domcontentloaded' });
      await p1.waitForTimeout(1500);
      await p1.close({ runBeforeUnload: true });
      const p2 = await pc.newPage();
      await p2.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
      await p2.waitForURL(/\/home-search\?/, { timeout: 10000 }).catch(() => {});
      const back = p2.url();
      if (!/\/home-search\?.*place=lakeville/.test(back)) throw new Error(`the home page stayed put (${back.replace(BASE, '')}) instead of going back to the Lakeville map search`);
      const p3 = await pc.newPage();
      await p3.goto(BASE + '/?home=1', { waitUntil: 'domcontentloaded' }); await p3.waitForTimeout(1000);
      if (new URL(p3.url()).pathname !== '/') throw new Error('?home=1 did not keep the home page');
      ok('Phone: back where you left off', true, `returned to ${back.replace(BASE, '')}`);
    } finally { await pc.close(); }
  });
  // Error reporter (Dec 1, 2026): a script file the browser couldn't load but the server has is a "blocked" note
  // (a blocker or bot), not a site error; a missing file still reports "script failed".
  await step('Error reporter: blocked script', async () => {
    const bc = await b.newContext();
    // Safari's engine in Playwright doesn't let tests intercept sendBeacon, so the report would slip past the check;
    // without sendBeacon the page sends the same report with fetch, which can be intercepted (Dec 2, 2026).
    await bc.addInitScript(() => { try { Object.defineProperty(Navigator.prototype, 'sendBeacon', { value: undefined, configurable: true }); } catch {} });
    const sent = [];
    await bc.route('**/api/client-error', async (r) => { sent.push(r.request().postDataJSON?.() ?? JSON.parse(r.request().postData() || '{}')); await r.fulfill({ status: 202, body: '{}' }); });
    let aborted = '';
    await bc.route(/\/_astro\/.*\.js$/, async (r) => { if (!aborted && r.request().method() === 'GET') { aborted = r.request().url(); return r.abort(); } return r.continue(); });
    const bp = await bc.newPage();
    try {
      await bp.goto(BASE + '/contact', { waitUntil: 'load' });
      for (let i = 0; i < 20 && !sent.length; i++) await bp.waitForTimeout(250);
      const kinds = sent.map((x) => x.kind);
      if (!aborted) throw new Error('the page loaded no script files to block');
      ok('Error reporter: blocked script', kinds.includes('blocked') && !kinds.includes('script'), `blocked ${aborted.split('/').pop()}; reported: ${kinds.join(', ') || 'nothing'}`);
    } finally { await bc.close(); }
  });
  await step('Visitor errors (7 days)', async () => {
    const r = await (await fetch('https://www.huerkamphomes.com/api/client-error')).json();
    // A page opened just as a new version deployed reports 'stale' plus 'script' (its old script files are gone): same cause.
    // "self.<random> is not a function" is code a crawler or extension injects (Nov 17, 2026: a crawler posing as Chrome
    // opened ~30 pages seconds apart right after two deploys); the site has no such names.
    const stalePages = new Set((r.errors ?? []).filter((g) => g.kind === 'stale').map((g) => g.page));
    r.total = (r.errors ?? []).filter((g) => !['map-flat', 'stale', 'blocked'].includes(g.kind) && !(g.kind === 'script' && stalePages.has(g.page)) && !/^Uncaught TypeError: self\.[a-z0-9]{8,} is not a function/.test(g.msg) && !/MetaMask|ethereum|web3|_AutofillCallbackHandler|__gCrWeb|__firefox__|DarkReader|WebGL2 is required to display this map|No Listener: tabs:|runtime\.sendMessage\(\)/i.test(g.msg)).reduce((n, g) => n + g.count, 0); // the backup map working as designed isn't an error; MetaMask (a wallet extension), _AutofillCallbackHandler (Facebook/Instagram's in-app browser on iPhone, Nov 12, 2026) and __gCrWeb (Chrome for iPhone's own injected bridge; 36 reports from one phone session on four listing pages, Dec 3, 2026) are other people's scripts; "No Listener: tabs:..." and "runtime.sendMessage()" are browser-extension messaging (Dec 10, 2026); "WebGL2 is required" is a browser that can't draw maps (it gets the backup view; AreaMap catches it quietly since Dec 9, 2026)
    const top = (r.errors ?? []).slice(0, 5).map((g) => `${g.count}× ${g.kind} "${g.msg.slice(0, 70)}" on ${g.page}`).join(' | ');
    ok('Visitor errors (7 days)', (r.total ?? 0) <= 20, `${r.total ?? 0} reported${top ? `: ${top}` : ''}`);
  });
  ok('No JavaScript errors', errors.length === 0, errors.slice(0, 5).join(' | '));
  console.log(`Site check: ${BASE} in ${BROWSER} (${new Date().toISOString()})`);
  console.log(results.join('\n'));
  process.exitCode = results.some((r) => r.startsWith('FAIL')) ? 1 : 0;
  await b.close();
})();
