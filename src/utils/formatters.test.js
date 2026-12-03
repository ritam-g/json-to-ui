import { formatScalar, isEmptyValue, toTitleCase } from './formatters.js';

describe('formatters', () => {
  it('converts snake_case and camelCase to Title Case', () => {
    expect(toTitleCase('pond_name')).toBe('Pond Name');
    expect(toTitleCase('dissolvedOxygen')).toBe('Dissolved Oxygen');
    expect(toTitleCase('is_active')).toBe('Is Active');
    expect(toTitleCase('row_count_verified')).toBe('Row Count Verified');
  });

  it('formats booleans, null, empty strings, and numbers without rounding', () => {
    expect(formatScalar(true)).toBe('Yes');
    expect(formatScalar(false)).toBe('No');
    expect(formatScalar(null)).toBe('Not available');
    expect(formatScalar(undefined)).toBe('Not available');
    expect(formatScalar('')).toBe('Not available');
    expect(formatScalar(8.3456)).toBe('8.3456');
  });

  it('detects empty values accurately', () => {
    expect(isEmptyValue(null)).toBe(true);
    expect(isEmptyValue('')).toBe(true);
    expect(isEmptyValue([])).toBe(true);
    expect(isEmptyValue({})).toBe(true);
    expect(isEmptyValue(0)).toBe(false);
    expect(isEmptyValue(false)).toBe(false);
  });
});
