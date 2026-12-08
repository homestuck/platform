/**
 * Type guard to narrow an argument as an HTML data attribute.
 *
 * @param value The value to verify as an HTML data attribute.
 */
export function isHTMLDataAttribute(value: unknown): value is `data-${string}` {
  return typeof value === 'string' && value.startsWith('data-')
}
