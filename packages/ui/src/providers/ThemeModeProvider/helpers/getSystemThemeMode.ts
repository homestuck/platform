'use client'

import type { ThemeMode } from '../types'

import { DARK_MEDIA_QUERY } from '../constants'

export const getSystemThemeMode = (
  event?: MediaQueryList | MediaQueryListEvent,
): Exclude<ThemeMode, 'system'> => {
  if ('window' in globalThis) event ??= globalThis.window.matchMedia(DARK_MEDIA_QUERY)
  return event?.matches ? 'dark' : 'light'
}
