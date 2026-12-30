'use client'

import type { ThemeMode as ThemeModeType, ThemeModeProviderProps, UseThemeModeProps } from './types'

import Script from 'next/script'
import React, {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { useLocalStorage } from '#hooks/useLocalStorage'

import { DARK_MEDIA_QUERY, THEME_MODES } from './constants'
import { disableAnimation } from './helpers/disableAnimation'
import { getSystemThemeMode } from './helpers/getSystemThemeMode'
import { script } from './script'

const ThemeModeContext = createContext<UseThemeModeProps | undefined>(undefined)

const defaultContext: UseThemeModeProps = { setThemeMode: (_) => {} }

// oxlint-disable-next-line react/display-name
export const ThemeModeScript = memo(
  ({
    storageKey,
    enableSystem,
    enableColorScheme,
    defaultThemeMode,
    nonce,
    scriptProps,
  }: Omit<ThemeModeProviderProps, 'children'> & { defaultThemeMode: ThemeModeType }) => {
    const scriptArgs = JSON.stringify([
      storageKey,
      defaultThemeMode,
      enableSystem,
      enableColorScheme,
    ]).slice(1, -1)

    return (
      <Script
        {...scriptProps}
        suppressHydrationWarning
        nonce={
          typeof window === 'undefined' ? nonce : ''
        }>{`(${script.toString()})(${scriptArgs})`}</Script>
    )
  },
)

export const useThemeMode = () => useContext(ThemeModeContext) ?? defaultContext

const ThemeMode = ({
  disableTransitionOnChange = false,
  enableSystem = true,
  enableColorScheme = true,
  storageKey = 'theme-mode',
  defaultThemeMode = enableSystem ? 'system' : 'light',
  children,
  nonce,
  scriptProps,
}: ThemeModeProviderProps) => {
  const [themeMode, setThemeMode] = useLocalStorage<ThemeModeType>(storageKey, defaultThemeMode)

  const [resolvedThemeMode, setResolvedThemeMode] = useState(() =>
    themeMode === 'system' ? getSystemThemeMode() : themeMode,
  )

  const applyThemeMode = useCallback(
    (themeMode?: string) => {
      let resolved = themeMode
      if (!resolved) return

      // If theme is system, resolve it before setting theme
      if (themeMode === 'system' && enableSystem) {
        resolved = getSystemThemeMode()
      }
      const enable = disableTransitionOnChange ? disableAnimation(nonce) : null
      const { documentElement } = document

      documentElement.classList.remove(...Object.values(THEME_MODES))
      if (resolved) documentElement.classList.add(resolved)

      if (enableColorScheme) {
        const fallback = (Object.values(THEME_MODES) as string[]).includes(defaultThemeMode)
          ? defaultThemeMode
          : ''
        const colorScheme = (Object.values(THEME_MODES) as string[]).includes(resolved)
          ? resolved
          : fallback
        documentElement.style.colorScheme = colorScheme
      }

      enable?.()
    },
    // oxlint-disable-next-line react/memo-dependencies
    [nonce],
  )

  const handleMediaQuery = useCallback(
    (e: MediaQueryListEvent | MediaQueryList) => {
      const resolved = getSystemThemeMode(e)
      setResolvedThemeMode(resolved)

      if (themeMode === 'system' && enableSystem) {
        applyThemeMode('system')
      }
    },
    [themeMode, applyThemeMode, enableSystem],
  )

  // Always listen to System preference
  useEffect(() => {
    const media = globalThis.window.matchMedia(DARK_MEDIA_QUERY)

    // oxlint-disable-next-line typescript/no-deprecated --- Intentionally use deprecated listener methods to support iOS & old browsers
    media.addListener(handleMediaQuery)
    // oxlint-disable-next-line react-you-might-not-need-an-effect/no-external-store-subscription
    handleMediaQuery(media)

    // oxlint-disable-next-line typescript/no-deprecated --- Intentionally use deprecated listener methods to support iOS & old browsers
    return () => media.removeListener(handleMediaQuery)
  }, [handleMediaQuery])

  // localStorage event handling
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return
      }

      // If default theme set, use it if localstorage === null (happens on local storage manual deletion)
      if (event.newValue) {
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        setThemeMode(event.newValue as ThemeModeType) // Direct state update to avoid loops
      } else {
        setThemeMode(defaultThemeMode)
      }
    }

    globalThis.window.addEventListener('storage', handleStorage)
    return () => globalThis.window.removeEventListener('storage', handleStorage)
  }, [setThemeMode])

  // Whenever theme or forcedTheme changes, apply it
  useEffect(() => {
    applyThemeMode(themeMode)
  }, [themeMode])

  const providerValue = useMemo(
    () => ({
      resolvedThemeMode: themeMode === 'system' ? resolvedThemeMode : themeMode,
      setThemeMode,
      systemTheme: enableSystem ? resolvedThemeMode : undefined,
      themeMode,
    }),
    [themeMode, setThemeMode, resolvedThemeMode, enableSystem],
  )

  return (
    <ThemeModeContext.Provider value={providerValue}>
      <ThemeModeScript
        {...{
          defaultThemeMode,
          enableColorScheme,
          enableSystem,
          nonce,
          scriptProps,
          storageKey,
        }}
      />

      {children}
    </ThemeModeContext.Provider>
  )
}

export const ThemeModeProvider = (props: ThemeModeProviderProps) => {
  const context = useContext(ThemeModeContext)

  // Ignore nested context providers, just passthrough children
  if (context) return props.children
  return <ThemeMode {...props} />
}

// Re-export types
export type { ThemeMode, ThemeModeProviderProps, UseThemeModeProps } from './types'
