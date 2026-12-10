/**
 * Checks if a value is an HTML element.
 *
 * @param {unknown} value - The value to check.
 * @returns {value is HTMLElement} `true` if the value is an HTML element, otherwise `false`.
 */
export function isHTMLElement(value: unknown): value is HTMLElement {
  return value instanceof HTMLElement
}
