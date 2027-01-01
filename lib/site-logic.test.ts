import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FAQ_ITEMS,
  HERO_SPLIT_CARDS,
  HERO_TRIAGE_TABS,
  HERO_TRUST_ITEMS,
  SERVICE_CARDS,
  SERVICE_TOWNS,
  SAMPLE_REVIEWS,
  PROCESS_STEPS,
  buildFaqJsonLd,
} from './site-data.ts';
import {
  EMPTY_QUOTE_FORM,
  validateQuoteForm,
  buildQuoteConfirmation,
} from './quote.ts';

test('hero triage exposes all 3 replica tabs with metrics', () => {
  assert.deepEqual(
    HERO_TRIAGE_TABS.map((t) => t.id),
    ['repair', 'maintenance', 'new-system']
  );
  for (const tab of HERO_TRIAGE_TABS) {
    assert.ok(tab.rows.length === 3, `${tab.id} should have 3 KPI rows`);
    assert.ok(tab.headlineFigure.length > 0);
  }
});

test('home-2 hero defines 3 trust items and 3 split action cards', () => {
  assert.equal(HERO_TRUST_ITEMS.length, 3);
  assert.deepEqual(
    HERO_SPLIT_CARDS.map((card) => card.id),
    ['repair', 'maintenance', 'new-system']
  );
  assert.ok(HERO_SPLIT_CARDS[0].href.startsWith('tel:'));
  assert.equal(HERO_SPLIT_CARDS[1].bookingValue, 'Septic Pumping');
  assert.equal(HERO_SPLIT_CARDS[2].bookingValue, 'Septic Installation');
});

test('replica section counts match template cadence', () => {
  assert.equal(SERVICE_CARDS.length, 8);
  assert.equal(SAMPLE_REVIEWS.length, 6);
  assert.equal(PROCESS_STEPS.length, 7);
  assert.equal(SERVICE_TOWNS.length, 12);
});

test('FAQ items follow strict 01-05 sequence and valid JSON-LD', () => {
  assert.deepEqual(
    FAQ_ITEMS.map((item) => item.number),
    ['01', '02', '03', '04', '05']
  );
  const ld = buildFaqJsonLd();
  assert.equal(ld['@type'], 'FAQPage');
  assert.equal(ld.mainEntity.length, 5);
  for (const entity of ld.mainEntity) {
    assert.equal(entity['@type'], 'Question');
    assert.ok(entity.acceptedAnswer.text.length > 20);
  }
});

test('validateQuoteForm flags missing name and short phone', () => {
  const errors = validateQuoteForm(EMPTY_QUOTE_FORM);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.equal(errors.email, undefined);
  assert.equal(errors.zip, undefined);
});

test('validateQuoteForm rejects invalid email and ZIP when supplied', () => {
  const errors = validateQuoteForm({
    ...EMPTY_QUOTE_FORM,
    name: 'Sam Miller',
    phone: '(828) 555-0192',
    email: 'not-an-email',
    zip: '288',
  });
  assert.equal(errors.name, undefined);
  assert.equal(errors.phone, undefined);
  assert.ok(errors.email);
  assert.ok(errors.zip);
});

test('buildQuoteConfirmation formats first name, service, zip, and offer', () => {
  const result = buildQuoteConfirmation({
    ...EMPTY_QUOTE_FORM,
    name: 'Jordan Lee',
    phone: '828-555-0114',
    zip: '28801',
    service: 'Septic Pumping',
    offer: 'Routine septic pump-out',
  });
  assert.match(result.headline, /Jordan/);
  assert.match(result.detail, /Septic Pumping/);
  assert.match(result.detail, /28801/);
  assert.match(result.detail, /Routine septic pump-out/);
});
