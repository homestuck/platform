/**
 * Type guard to narrow an argument as a function.
 *
 * @param value The value to verify as a function.
 */
export const isFunction = <
  // oxlint-disable-next-line typescript/no-unnecessary-type-parameters typescript/no-explicit-any
  TFunction extends (...args: any[]) => any = (...args: unknown[]) => unknown,
>(
  value: unknown,
): value is TFunction => typeof value === 'function'
