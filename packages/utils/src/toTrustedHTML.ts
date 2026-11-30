import type { CSSSelector } from '@homestuck/types'

import { toKebabCase } from './toKebabCase'

function iterator(selector: CSSSelector, depth = 1): string {
  return Object.entries(selector)
    .map(([key, value]) =>
      typeof value === 'string' || typeof value === 'number'
        ? `${'  '.repeat(depth)}${toKebabCase(key)}: ${String(value)};`
        : // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          `${key} {\r\n${iterator(value as CSSSelector, depth + 1)}\r\n}`,
    )
    .join('\r\n')
}

/**
 * Formats a given `CSSSelector` object to a `TrustedHTML` string.
 *
 * @example
 *   toTrustedHTML({ ':root': { backgroundColor: '#ff0000' } }) // { ':root': { backgroundColor: '#ff0000' } } -> ':root {\r\n  background-color: #ff0000;\r\n}'
 *
 * @param value The `CSSSelector` object to format.
 * @returns {string} The CSS styles as a `TrustedHTML` string.
 */
export const toTrustedHTML = (value?: CSSSelector): TrustedHTML => {
  if (!value) return ''

  return iterator(value)
}
