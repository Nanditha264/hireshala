import { describe, it, expect } from 'vitest';
import { lookup, pad, toDateOnly } from '../adminMapperUtils';

describe('pad', () => {
  it('left-pads single digits with a zero', () => {
    expect(pad(5)).toBe('05');
    expect(pad(12)).toBe('12');
  });
});

describe('toDateOnly', () => {
  it('formats a date as YYYY-MM-DD in local time', () => {
    expect(toDateOnly(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    expect(toDateOnly(new Date(2026, 10, 20))).toBe('2026-11-20');
  });

  it('accepts ISO strings', () => {
    expect(toDateOnly('2026-11-18T10:00:00.000Z')).toMatch(/^2026-11-1[789]$/);
  });

  it('returns an empty string for missing or invalid values', () => {
    expect(toDateOnly(undefined)).toBe('');
    expect(toDateOnly(null)).toBe('');
    expect(toDateOnly('')).toBe('');
    expect(toDateOnly('not-a-date')).toBe('');
  });
});

describe('lookup', () => {
  const map = { live: 'PUBLISHED' };

  it('returns the value for an own key', () => {
    expect(lookup(map, 'live')).toBe('PUBLISHED');
  });

  it('returns null for a missing key', () => {
    expect(lookup(map, 'missing')).toBeNull();
  });

  it('never matches inherited keys', () => {
    expect(lookup(map, 'constructor')).toBeNull();
    expect(lookup(map, '__proto__')).toBeNull();
    expect(lookup(map, 'toString')).toBeNull();
  });
});
