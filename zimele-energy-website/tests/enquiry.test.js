import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiry, createEnquiryText } from '../src/lib/enquiry.js';
test('an empty enquiry cannot silently succeed', () =>
  assert.deepEqual(Object.keys(validateEnquiry({ name: ' ', email: 'bad', message: '' })), [
    'name',
    'email',
    'message',
  ]));
test('valid enquiry keeps the organisation optional', () =>
  assert.deepEqual(
    validateEnquiry({ name: 'Test', email: 'test@example.com', message: 'An enquiry.' }),
    {},
  ));
test('copied enquiries contain the complete draft, including reply address', () => {
  const text = createEnquiryText({
    name: ' Test ',
    email: 'test@example.com',
    organisation: '',
    message: 'Hello',
  });
  assert.match(text, /Name: Test/);
  assert.match(text, /test@example.com/);
  assert.match(text, /Not supplied/);
  assert.ok(text.endsWith('Hello'));
});

test('mine enquiries include site location and accept an optional diesel volume', () => {
  const draft = {
    type: 'mine',
    name: 'Test',
    email: 'test@example.com',
    organisation: 'Test Mine',
    location: 'Emalahleni',
    message: 'Diesel supply enquiry.',
  };
  assert.deepEqual(validateEnquiry(draft), {});
  assert.equal(
    validateEnquiry({ ...draft, monthlyVolume: '-2' }).monthlyVolume,
    'Enter a whole number greater than zero.',
  );
  assert.match(
    createEnquiryText({ ...draft, monthlyVolume: '50000' }),
    /Site location: Emalahleni\nEstimated monthly diesel volume \(litres\): 50000/,
  );
});

test('trucking enquiries include fleet size and omit diesel volume from a previous selection', () => {
  const draft = {
    type: 'trucking',
    name: 'Test',
    email: 'test@example.com',
    organisation: 'Test Logistics',
    location: 'Durban',
    monthlyVolume: '50000',
    fleetSize: '12',
    message: 'Diesel access enquiry.',
  };
  assert.deepEqual(validateEnquiry(draft), {});
  const text = createEnquiryText(draft);
  assert.match(text, /Operating area: Durban\nFleet size \(trucks\): 12/);
  assert.doesNotMatch(text, /50000/);
});
