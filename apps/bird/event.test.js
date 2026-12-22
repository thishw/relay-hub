const test = require('node:test');
const assert = require('node:assert/strict');
const translations = require('./public/i18n.js');

for (const [lang, { guide }] of Object.entries(translations)) {
  test(`Bird Christmas notice ends at midnight in Korea (${lang})`, () => {
    const start = Date.parse('2026-12-21T10:00:00+09:00');
    const lastMinute = Date.parse('2026-12-24T23:59:00+09:00');
    const midnight = Date.parse('2026-12-25T00:00:00+09:00');
    assert.equal(guide.eventText(start - 1), '');
    assert.match(guide.eventText(start), /Npay/);
    assert.match(guide.eventText(lastMinute), /Npay/);
    assert.equal(guide.nextChange(lastMinute), midnight);
    assert.equal(guide.eventText(midnight), '');
    assert.equal(guide.nextChange(midnight), null);
  });
}
