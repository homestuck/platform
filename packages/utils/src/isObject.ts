/**
 * Checks if a value is an object.
 *
 * @param {unknown} value - The value to check.
 * @returns {value is Record<string, unknown>} `true` if the value is an object, otherwise `false`.
 */
export const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
