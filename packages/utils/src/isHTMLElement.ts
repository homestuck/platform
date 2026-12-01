/**
 * Type guard to narrow an argument as an HTMLElement.
 *
 * @param value The value to verify as a function.
 */
export function isHTMLElement(value: unknown): value is HTMLElement {
  return value instanceof HTMLElement
}
