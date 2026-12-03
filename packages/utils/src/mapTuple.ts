import type { Tuple } from '@homestuck/types'

/**
 * @template T - The type of the tuple to map.
 * @template U - The type of tuple to which each element of the tuple will be mapped.
 * @param tuple - The tuple to map.
 * @param fn - The function to execute for each element in the tuple.
 * @returns {U} - A mapped tuple.
 */
export const mapTuple = <T extends readonly unknown[], U extends Tuple<unknown, T['length']>>(
  tuple: T,
  fn: (item: T[number], index: number) => U[keyof U],
): U => {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return tuple.map((item, index) => fn(item, index)) as U
}
