'use client'

import { useCallback, useRef } from 'react'

import { useIsomorphicLayoutEffect } from '#hooks/useIsomorphicLayoutEffect'

/**
 * Custom hook that creates a memoized event callback.
 *
 * @example
 *   ;```tsx
 *   const handleClick = useEventCallback((event) => {
 *     // Handle the event here
 *   })
 *   ```
 *
 * @template Args - An array of argument types for the event callback.
 * @template R - The return type of the event callback.
 * @param {(...args: Args) => R} fn - The callback function.
 * @returns {(...args: Args) => R} A memoized event callback function.
 * @public
 * @see [Documentation](https://usehooks-ts.com/react-hook/use-event-callback)
 */
export function useEventCallback<Args extends unknown[], R>(
  fn: (...args: Args) => R,
): (...args: Args) => R
export function useEventCallback<Args extends unknown[], R>(
  fn: ((...args: Args) => R) | undefined,
): ((...args: Args) => R) | undefined
export function useEventCallback<Args extends unknown[], R>(
  fn: ((...args: Args) => R) | undefined,
): ((...args: Args) => R) | undefined {
  const ref = useRef<typeof fn>(() => {
    throw new Error('Cannot call an event handler while rendering.')
  })

  useIsomorphicLayoutEffect(() => {
    ref.current = fn
  }, [fn])

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return useCallback((...args: Args) => ref.current?.(...args), [ref]) as (...args: Args) => R
}
