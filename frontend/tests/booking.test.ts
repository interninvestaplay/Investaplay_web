import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bookingError } from '../lib/booking-time';

test('booking uses the selected zone and rejects invalid or ambiguous times', () => {
  const now = Date.parse('2027-01-01T06:00:00Z');
  const time = '2027-01-01T11:00';
  assert.match(bookingError(time, 'Asia/Kolkata', now), /future/);
  assert.equal(bookingError(time, 'UTC', now), '');
  assert.match(bookingError(time, 'Bad/Zone', now), /valid time zone/);
  for (const value of ['2027-03-14T02:30', '2027-11-07T01:30'])
    assert.match(bookingError(value, 'America/New_York', now), /clocks/);
});
