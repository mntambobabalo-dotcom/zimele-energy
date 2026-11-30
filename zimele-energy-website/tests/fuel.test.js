import test from 'node:test';
import assert from 'node:assert/strict';
import { normaliseFuelFeed, formatFuelPrice } from '../src/lib/fuel.js';

const now = new Date('2026-10-21T12:00:00Z');
const valid = {
  grade: '50ppm',
  region: 'coastal',
  priceZarPerLitre: 20,
  effectiveDate: '2026-10-07',
  sourceUrl: 'https://www.dmpr.gov.za/',
};
test('missing prices stay empty, never become zero-priced quotes', () => {
  assert.deepEqual(normaliseFuelFeed({ prices: [] }, now).prices, []);
  assert.equal(
    normaliseFuelFeed({ prices: [{ ...valid, priceZarPerLitre: null }] }, now).prices.length,
    0,
  );
});
test('invalid, future and impossible dates are rejected', () => {
  for (const effectiveDate of ['2026-02-31', '2027-01-01', '', '2026-13-01'])
    assert.equal(
      normaliseFuelFeed({ prices: [{ ...valid, effectiveDate }] }, now).prices.length,
      0,
    );
});
test('quotes require provenance, a known grade, region and positive numeric value', () => {
  for (const override of [
    { sourceUrl: '' },
    { sourceUrl: 'javascript:bad' },
    { grade: 'petrol' },
    { region: 'unknown' },
    { priceZarPerLitre: '20' },
    { priceZarPerLitre: 0 },
  ])
    assert.equal(normaliseFuelFeed({ prices: [{ ...valid, ...override }] }, now).prices.length, 0);
});
test('old quotes are marked as previous published updates', () => {
  assert.equal(normaliseFuelFeed({ prices: [valid] }, now).prices[0].stale, false);
  assert.equal(
    normaliseFuelFeed({ prices: [{ ...valid, effectiveDate: '2026-01-07' }] }, now).prices[0].stale,
    true,
  );
});
test('SA currency formatting retains two decimal places', () =>
  assert.match(formatFuelPrice(20.5), /20[.,]50/));
test('historical duplicates select the latest quote and malformed records are skipped', () => {
  const feed = normaliseFuelFeed(
    { prices: [null, { ...valid, effectiveDate: '2026-09-02', priceZarPerLitre: 19 }, valid] },
    now,
  );
  assert.equal(feed.prices.length, 1);
  assert.equal(feed.prices[0].effectiveDate, '2026-10-07');
  assert.equal(
    normaliseFuelFeed({ prices: [{ ...valid, sourceUrl: 'https://' }] }, now).prices.length,
    0,
  );
});
