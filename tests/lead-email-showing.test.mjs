// Team email for a showing request leads with the person and the home (Jason, Dec 11, 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { leadEmail } from '../src/lib/notify.mjs';

const f = { firstName: 'Francisco', lastName: 'Solis', email: 'f@example.com', phone: '6512483361', propStreet: '7453 Concord Boulevard', propCity: 'Inver Grove Heights', propZip: '55076', propPrice: '269990', showingDay: 'Sat, Dec 12', showingTime: '12:00 pm', tourType: 'In person' };

test('showing request subject and first line', () => {
  const e = leadEmail('Showing request', f, '/homes/x');
  assert.equal(e.subject, 'SHOWING REQUEST: Francisco Solis – 7453 Concord Boulevard, Inver Grove Heights ($269,990)');
  assert.match(e.text, /^Francisco Solis wants to see 7453 Concord Boulevard, Inver Grove Heights \(\$269,990\)\. Preferred: Sat, Dec 12, 12:00 pm, In person\./);
  assert.match(e.html, /wants to see/);
});

test('undelivered showing request still says ACTION NEEDED', () => {
  assert.match(leadEmail('Showing request', f, '', false).subject, /^ACTION NEEDED: SHOWING REQUEST: Francisco Solis/);
});

test('other forms keep their subject', () => {
  assert.equal(leadEmail('Home value request', { firstName: 'Pat', lastName: 'Jones' }).subject, 'New website lead: Home value request from Pat Jones');
});
