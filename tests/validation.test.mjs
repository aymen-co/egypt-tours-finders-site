import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { validateInquiry } from '../server/validation.mjs';

const base = {
  name: ' Omar ',
  email: 'omar@example.com',
  message: 'Is the airport transfer private?',
};

describe('validateInquiry', () => {
  it('trims text and fills optional fields with null or empty values', () => {
    const { value } = validateInquiry(base);
    assert.deepEqual(value, {
      name: 'Omar',
      email: 'omar@example.com',
      phone: '',
      message: 'Is the airport transfer private?',
      tourId: null,
      travelDate: null,
      travelers: null,
    });
  });

  it('treats a non-object body as empty', () => {
    const { errors } = validateInquiry('text');
    assert.ok(errors.name && errors.email && errors.message);
  });

  it('checks phone numbers', () => {
    assert.ok(validateInquiry({ ...base, phone: 'abc' }).errors.phone);
    assert.equal(validateInquiry({ ...base, phone: '+20 101 054 5015' }).errors, undefined);
  });

  it('allows today but not yesterday as a travel date', () => {
    const today = new Date('2030-06-10T12:00:00Z');
    assert.equal(
      validateInquiry({ ...base, travelDate: '2030-06-10' }, { today }).errors,
      undefined,
    );
    assert.ok(validateInquiry({ ...base, travelDate: '2030-06-09' }, { today }).errors.travelDate);
  });
});
