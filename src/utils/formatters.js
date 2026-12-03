/**
 * Converts snake_case, camelCase, or kebab-case keys into Title Case labels.
 * Example: "pond_name" -> "Pond Name", "dissolvedOxygen" -> "Dissolved Oxygen"
 * @param {string} key
 * @returns {string}
 */
export function toTitleCase(key) {
  if (typeof key !== 'string' || key.trim() === '') {
    return '';
  }

  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Checks whether a value is considered empty for display purposes.
 * @param {unknown} value
 * @returns {boolean}
 */
export function isEmptyValue(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  if (Array.isArray(value) && value.length === 0) return true;
  if (isPlainObject(value) && Object.keys(value).length === 0) return true;
  return false;
}

/**
 * Checks whether a value is a plain non-null, non-array object.
 * @param {unknown} value
 * @returns {boolean}
 */
export function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Formats a primitive/scalar value without inventing units or rounding numbers.
 * @param {unknown} value
 * @returns {string}
 */
export function formatScalar(value) {
  if (value === null || value === undefined) return 'Not available';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') {
    return value.trim() === '' ? 'Not available' : value;
  }
  return String(value);
}

/**
 * Checks if an array contains only plain objects.
 * @param {unknown[]} arr
 * @returns {boolean}
 */
export function isObjectArray(arr) {
  return Array.isArray(arr) && arr.length > 0 && arr.every((item) => isPlainObject(item));
}
