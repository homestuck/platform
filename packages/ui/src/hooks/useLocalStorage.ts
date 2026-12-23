'use client'

import { useCallback, useMemo, useSyncExternalStore } from 'react'

import { isFunction } from '@homestuck/utils/isFunction'

const LOCAL_STORAGE_EVENT = 'local-storage-sync'

const isCustomEvent = <T>(event: Event): event is CustomEvent<T> => {
  return event instanceof CustomEvent
}

function dispatchStorageEvent(key: string) {
  globalThis.window.dispatchEvent(new CustomEvent(LOCAL_STORAGE_EVENT, { detail: { key } }))
}

type Deserializer<T> = (raw: string) => T
// | ((text: string, reviver?: (key: string, value: T, context: { source?: string }) => T) => T)

/**
 * Options for customizing the behavior of serialization and deserialization.
 *
 * @template T - The type of the state to be stored in local storage.
 */
type UseLocalStorageOptions<T> = {
  /**
   * A function to serialize the value before storing it.
   */
  serializer?: (value: T) => string
  /**
   * A function to deserialize the stored value.
   */
  deserializer?: (raw: string) => T
  /**
   * If `true` (default), the hook will initialize reading the local storage. In SSR, you should set
   * it to `false`, returning the initial value initially.
   *
   * @default true
   */
  initializeWithValue?: boolean
}

/**
 * Custom hook that uses the [`localStorage
 * API`](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) to persist state
 * across page reloads.
 *
 * @example
 *   // Access the `count` value, the `setCount` function to update it and `removeCount` function to remove the key from storage.
 *   const [count, setCount, removeCount] = useLocalStorage('count', 0)
 *
 * @template T - The type of the state to be stored in local storage.
 * @param {string} key - The key under which the value will be stored in local storage.
 * @param {T | (() => T)} initialValue - The initial value of the state or a function that returns
 *   the initial value.
 * @param {UseLocalStorageOptions<T>} [options] - Options for customizing the behavior of
 *   serialization and deserialization (optional).
 * @returns {[T, Dispatch<SetStateAction<T>>, () => void]} A tuple containing the stored value, a
 *   function to set the value and a function to remove the key from storage.
 * @public
 * @see [Documentation](https://usehooks-ts.com/react-hook/use-local-storage)
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T | (() => T),
  options?: UseLocalStorageOptions<T>,
) {
  const serialize = options?.serializer ?? JSON.stringify
  const deserialize: Deserializer<T> = options?.deserializer ?? JSON.parse
  const resolvedInitialValue = useMemo(
    () => (isFunction(initialValue) ? initialValue() : initialValue),
    [initialValue],
  )

  const subscribe = useCallback(
    (callback: () => void) => {
      const handleStorage = (event: StorageEvent) => {
        if (event.key === key || event.key === null) {
          callback()
        }
      }

      const handleCustomStorage = (event: Event) => {
        if (isCustomEvent<{ key: string }>(event) && event.detail?.key === key) {
          callback()
        }
      }

      globalThis.window.addEventListener('storage', handleStorage)
      globalThis.window.addEventListener(LOCAL_STORAGE_EVENT, handleCustomStorage)

      return () => {
        globalThis.window.removeEventListener('storage', handleStorage)
        globalThis.window.removeEventListener(LOCAL_STORAGE_EVENT, handleCustomStorage)
      }
    },
    [key],
  )

  // Return the raw string so React's Object.is check stays stable
  const getSnapshot = useCallback((): string | null => {
    try {
      return globalThis.window.localStorage.getItem(key)
    } catch {
      return null
    }
  }, [key])

  const getServerSnapshot = useCallback((): string | null => null, [])

  const rawValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Deserialize outside of getSnapshot to avoid infinite re-render loops
  const value = useMemo<T>(() => {
    if (rawValue === null) {
      return resolvedInitialValue
    }
    try {
      return deserialize(rawValue)
    } catch (error) {
      // oxlint-disable-next-line no-console
      console.warn(`Error deserializing localStorage key "${key}":`, error)
      return resolvedInitialValue
    }
  }, [rawValue, resolvedInitialValue, deserialize, key])

  const setValue = useCallback(
    (updater: T | ((prev: T) => T)) => {
      try {
        const currentRaw = globalThis.window.localStorage.getItem(key)
        const currentValue = currentRaw === null ? resolvedInitialValue : deserialize(currentRaw)

        const nextValue = isFunction<(prev: T) => T>(updater) ? updater(currentValue) : updater

        globalThis.window.localStorage.setItem(key, serialize(nextValue))

        dispatchStorageEvent(key)
      } catch (error) {
        // oxlint-disable-next-line no-console
        console.warn(`Error setting localStorage key "${key}":`, error)
      }
    },
    [key, resolvedInitialValue, serialize, deserialize],
  )

  const removeValue = useCallback(() => {
    try {
      globalThis.window.localStorage.removeItem(key)
      dispatchStorageEvent(key)
    } catch (error) {
      // oxlint-disable-next-line no-console
      console.warn(`Error removing localStorage key "${key}":`, error)
    }
  }, [key])

  return [value, setValue, removeValue] as const
}
