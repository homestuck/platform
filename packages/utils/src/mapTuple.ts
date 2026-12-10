import type { Tuple } from '@homestuck/types'

/**
 * @template T - The type of the tuple to map.
 * @template U - The type to which each element of `T` will be mapped.
 * @param {T} items - The tuple to map.
 * @param {N} count - The number of tuple elements to map
 * @param {(item: T[number], index: keyof T) => U} mapFn - The function to execute for each element
 *   in the tuple.
 * @param {(index: number) => U} fallbackFn - A fallback function to execute when `count` is greater
 *   than the length of `items`.
 * @returns {Tuple<U, N>} - A mapped tuple.
 */
export const mapTuple = <T extends readonly unknown[], U, N extends number = T['length']>(
  items: T,
  count: N,
  mapFn: (item: T[number], index: keyof T) => U,
  fallbackFn: (index: number) => U,
): Tuple<U, N> => {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return Array.from({ length: count }, (_, index) => {
    return index < items.length && items[index] !== undefined
      ? mapFn(items[index], index)
      : fallbackFn(index)
  }) as Tuple<U, N>
}
