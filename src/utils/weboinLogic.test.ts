import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cycleServiceIndex,
  easeOutCubic,
  formatCountValue,
  getDialWindow,
  isValidEmail,
  isValidPhone,
  parseStatValue,
  validateInquiryForm,
  validateNewsletterEmail,
} from './weboinLogic';

test('email validation accepts standard addresses and rejects invalid ones', () => {
  assert.equal(isValidEmail('sales@weboin.com'), true);
  assert.equal(isValidEmail(' founder+test@domain.co.in '), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@b'), false);
  assert.equal(isValidEmail(''), false);
});

test('phone validation enforces 10 to 15 digits', () => {
  assert.equal(isValidPhone('+91 94038 91477'), true);
  assert.equal(isValidPhone('9876543210'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('1234567890123456'), false);
});

test('inquiry form validates required fields and optional phone', () => {
  const ok = validateInquiryForm({
    name: 'Arun Kumar',
    email: 'arun@brand.com',
    phone: '+91 9403891477',
    service: 'Search Engine Optimization',
    message: 'Need local SEO.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});

  const bad = validateInquiryForm({
    name: 'A',
    email: 'bad',
    phone: '99',
    service: '',
    message: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.service);
});

test('newsletter email validation returns helpful messages', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('invalid@').valid, false);
  assert.equal(validateNewsletterEmail('team@weboin.com').valid, true);
});

test('service dial cycling wraps cleanly in both directions', () => {
  assert.equal(cycleServiceIndex(0, 10, -1), 9);
  assert.equal(cycleServiceIndex(9, 10, 1), 0);
  assert.equal(cycleServiceIndex(2, 10, 3), 5);
  assert.equal(cycleServiceIndex(0, 0, 1), 0);
});

test('getDialWindow centers the active item with wrapped neighbors', () => {
  const items = ['s1', 's2', 's3', 's4', 's5', 's6'];
  const win = getDialWindow(items, 0, 1);
  assert.deepEqual(
    win.map((w) => [w.item, w.index, w.offset]),
    [
      ['s6', 5, -1],
      ['s1', 0, 0],
      ['s2', 1, 1],
    ]
  );
});

test('parseStatValue extracts numeric targets and suffixes cleanly', () => {
  assert.deepEqual(parseStatValue('13+'), { target: 13, suffix: '+' });
  assert.deepEqual(parseStatValue('60%'), { target: 60, suffix: '%' });
  assert.deepEqual(parseStatValue('27+'), { target: 27, suffix: '+' });
  assert.deepEqual(parseStatValue('4.5x'), { target: 4.5, suffix: 'x' });
});

test('easeOutCubic clamps bounds and slows near completion', () => {
  assert.equal(easeOutCubic(-0.2), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.8);
});

test('formatCountValue rounds cleanly and appends suffix', () => {
  assert.equal(formatCountValue(12.6, '+'), '13+');
  assert.equal(formatCountValue(54.2, '%'), '54%');
  assert.equal(formatCountValue(0, '+'), '0+');
});

