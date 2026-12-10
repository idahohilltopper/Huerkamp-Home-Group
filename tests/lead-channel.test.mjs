// Lead channel (Dec 10, 2026): ad and referrer details a visitor arrived with reach Follow Up Boss as a tag, a note line
// and the campaign fields; the lead source stays "huerkamphomes.com" until CHANNEL_SOURCES is turned on.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildEvent, channelOf, SOURCE, CHANNEL_SOURCES } from '../src/lib/lead.mjs';

const lead = (src, form = 'contact') => buildEvent({ form, fields: { firstName: 'Pat', lastName: 'Jones', email: 'pat@example.com' }, elapsed: 9000, page: '/sell', src }).event;

test('channels', () => {
  assert.equal(channelOf({ gclid: 'x' }), 'Google Ads');
  assert.equal(channelOf({ utm_source: 'google', utm_medium: 'cpc' }), 'Google Ads');
  assert.equal(channelOf({ utm_source: 'facebook', utm_medium: 'paid_social' }), 'Facebook Ads');
  assert.equal(channelOf({ fbclid: 'x', utm_medium: 'paid' }), 'Facebook Ads');
  assert.equal(channelOf({ fbclid: 'x' }), 'Facebook');
  assert.equal(channelOf({ ref: 'www.google.com' }), 'SEO (organic search)');
  assert.equal(channelOf({ ref: 'www.bing.com' }), 'SEO (organic search)');
  assert.equal(channelOf({ utm_source: 'share', utm_medium: 'copy' }), 'Shared link');
  assert.equal(channelOf({ utm_source: 'newsletter' }), 'Campaign: newsletter');
  assert.equal(channelOf({ ref: 'www.zillow.com' }), 'Referral: www.zillow.com');
  assert.equal(channelOf({}), null);
});

test('Google Ads lead: tag, note, campaign fields, source unchanged', () => {
  const e = lead({ last: { gclid: 'abc', utm_campaign: 'Sellers', utm_term: 'sell my house' } });
  assert.ok(e.person.tags.includes('Google Ads'));
  assert.match(e.message, /Lead channel: Google Ads/);
  assert.deepEqual(e.campaign, { source: 'google', medium: 'cpc', campaign: 'Sellers', term: 'sell my house' });
  assert.equal(e.source, `${SOURCE} - Google Ads`);
});

test('sources: only Google Ads and Facebook Ads change it', () => {
  assert.deepEqual(CHANNEL_SOURCES, ['Google Ads', 'Facebook Ads']);
  assert.equal(lead({ last: { utm_source: 'facebook', utm_medium: 'paid' } }).source, `${SOURCE} - Facebook Ads`);
  for (const t of [{ fbclid: 'x' }, { ref: 'www.google.com' }, { ref: 'www.zillow.com' }, { utm_source: 'newsletter' }, {}]) assert.equal(lead({ last: t }).source, SOURCE);
  assert.equal(lead(null).source, SOURCE);
  assert.equal(buildEvent({ form: 'youtube', fields: { firstName: 'Pat', lastName: 'Jones', email: 'pat@example.com' }, elapsed: 9000, src: { last: { gclid: 'x' } } }).event.source, 'YouTube - Living in Minneapolis');
});

test('no source data: Direct; hot signals carry none', () => {
  assert.ok(lead(null).person.tags.includes('Direct'));
  const hot = buildEvent({ form: 'hot-return', fields: { email: 'pat@example.com' }, elapsed: 99999, src: { last: { gclid: 'x' } } }).event;
  assert.ok(!hot.person.tags.includes('Google Ads') && !hot.person.tags.includes('Direct') && !hot.campaign);
});

test('junk in src is trimmed and ignored', () => {
  const e = lead({ last: { utm_source: 'x'.repeat(500), evil: '<script>' } });
  assert.ok(!JSON.stringify(e).includes('evil'));
  assert.ok(e.campaign.source.length <= 200);
});
