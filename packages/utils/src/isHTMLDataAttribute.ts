import type { HTMLDataAttribute } from '@homestuck/types'

/**
 * Checks if a value is an HTML `data-*` attribute.
 *
 * @param {unknown} value - The value to check.
 * @returns {value is HTMLDataAttribute} `true` if the value is an HTML `data-*` attribute,
 *   otherwise `false`.
 */
export function isHTMLDataAttribute(value: unknown): value is HTMLDataAttribute {
  return typeof value === 'string' && value.startsWith('data-')
}
