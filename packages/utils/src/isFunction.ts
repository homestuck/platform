/**
 * Checks if a value is a function.
 *
 * @param {unknown} value - The value to check.
 * @returns {value is TFunction} `true` if the value is a function, otherwise `false`.
 */
export const isFunction = <
  // oxlint-disable-next-line typescript/no-unnecessary-type-parameters
  TFunction extends (...args: never[]) => unknown = (...args: unknown[]) => unknown,
>(
  value: unknown,
): value is TFunction => typeof value === 'function'
