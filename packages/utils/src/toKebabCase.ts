import { transform } from 'inflection'

import type { KebabCase } from '@homestuck/types'

/**
 * Formats a given `string` to kebab case.
 *
 * @example
 *   toKebabCase('fooBar') // 'fooBar' -> 'foo-bar'
 *
 * @param {T} value The string to format.
 * @returns {string} The given string in kebab case.
 */
export const toKebabCase = <T extends string>(value: T): KebabCase<T> =>
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  transform(value, ['underscore', 'dasherize']) as KebabCase<T>
