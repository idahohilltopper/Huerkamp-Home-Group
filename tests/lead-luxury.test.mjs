// Luxury leads (src/lib/lead.mjs): tagged "Luxury lead" and assigned to Colin Manson or Brooke Huerkamp (Jason, Nov 30, 2026).
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildEvent, luxuryAgent } from '../src/lib/lead.mjs';

const send = (form, email) => buildEvent({ form, fields: { firstName: 'Pat', lastName: 'Lee', email }, page: '/luxury', elapsed: 9000 });
const person = (email) => ['luxury-valuation', email];

test('a luxury valuation goes to Colin or Brooke, tagged Luxury lead and Seller lead', () => {
  const out = send(...person('pat@example.net'));
  const ev = out.event;
  assert.ok(['Colin Manson', 'Brooke Huerkamp'].includes(ev.person.assignedTo));
  assert.ok(ev.person.tags.includes('Luxury lead'));
  assert.ok(ev.person.tags.includes('Seller lead'));
});

test('the same person always gets the same agent, and both agents get leads', () => {
  assert.equal(luxuryAgent('Pat@Example.net').name, luxuryAgent('pat@example.net ').name);
  const names = new Set(Array.from({ length: 40 }, (_, i) => luxuryAgent(`p${i}@x.co`).name));
  assert.deepEqual([...names].sort(), ['Brooke Huerkamp', 'Colin Manson']);
});

test('other forms are not assigned by the luxury rule', () => {
  const out = send('contact', 'pat@example.net');
  const ev = out.event;
  assert.equal(ev.person.assignedTo, undefined);
  assert.ok(!ev.person.tags.includes('Luxury lead'));
});

test('downloading a luxury free guide is a luxury lead; other guides are not', () => {
  const lux = buildEvent({ form: 'free-guide', fields: { firstName: 'Pat', lastName: 'Lee', email: 'pat@example.net', guide: 'Luxury Seller Guide' }, page: '/free-guides/selling-a-luxury-home', elapsed: 9000 }).event;
  assert.ok(lux.person.tags.includes('Luxury lead'));
  assert.ok(['Colin Manson', 'Brooke Huerkamp'].includes(lux.person.assignedTo));
  const other = buildEvent({ form: 'free-guide', fields: { firstName: 'Pat', lastName: 'Lee', email: 'pat@example.net', guide: 'VA Loan Guide' }, page: '/free-guides/va-loans-in-minnesota', elapsed: 9000 }).event;
  assert.ok(!other.person.tags.includes('Luxury lead'));
  assert.equal(other.person.assignedTo, undefined);
});
