'use client'

import type { Theme as ThemeType, ThemeProviderProps, ThemeContextValue, ThemeMode } from './types'

import Script from 'next/script'
import * as React from 'react'

import { isFunction } from '@homestuck/utils/isFunction'

import { useLocalStorage } from '#hooks/useLocalStorage'

import { DARK_MEDIA_QUERY, THEME_MODES } from './constants'
import {
  attributeToUpdate,
  disableAnimation,
  getSystemThemeMode,
  updateElementClassList,
  updateElementDataAttribute,
} from './helpers'
import { script } from './script'

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}

export const ThemeScript = React.memo(
  ({
    availableThemes,
    defaultThemeMode,
    enableColorScheme,
    enableSystem,
    forcedTheme,
    forcedThemeMode,
    nonce,
    scriptProps,
    themeAttribute,
    themeModeAttribute,
    themeStorageKey,
    themeModeStorageKey,
  }: Omit<ThemeProviderProps, 'children'> & { defaultThemeMode: string }) => {
    const scriptArgs = JSON.stringify([
      availableThemes,
      defaultThemeMode,
      enableColorScheme,
      enableSystem,
      forcedTheme,
      forcedThemeMode,
      themeAttribute,
      themeModeAttribute,
      themeStorageKey,
      themeModeStorageKey,
    ]).slice(1, -1)

    return (
      <Script
        nonce={globalThis.window === undefined ? nonce : ''}
        {...scriptProps}
        suppressHydrationWarning>
        {`(${script.toString()})(${scriptArgs})`}
      </Script>
    )
  },
)
ThemeScript.displayName = 'ThemeScript'

const Theme = ({
  themeAttribute = 'data-theme',
  themeModeAttribute = 'data-theme-mode',
  children,
  disableTransitionOnChange = false,
  enableSystem = true,
  defaultThemeMode = enableSystem ? 'system' : 'light',
  availableThemes,
  enableColorScheme = true,
  forcedTheme,
  forcedThemeMode,
  nonce,
  themeStorageKey = 'theme',
  themeModeStorageKey = 'theme-mode',
  scriptProps,
}: ThemeProviderProps) => {
  const [theme, setThemeState] = useLocalStorage<ThemeType>(themeStorageKey, 'default', {
    initializeWithValue: false,
  })
  const [themeMode, setThemeModeState] = useLocalStorage<ThemeMode>(
    themeModeStorageKey,
    defaultThemeMode,
    {
      initializeWithValue: false,
    },
  )
  const [resolvedThemeMode, setResolvedThemeMode] = React.useState(() =>
    themeMode === 'system' ? getSystemThemeMode() : themeMode,
  )

  const setTheme = React.useCallback((value: ThemeType | ((prevValue: ThemeType) => ThemeType)) => {
    if (isFunction<(prevValue: ThemeType) => ThemeType>(value)) {
      setThemeState((prevValue) => value(prevValue))
    } else {
      setThemeState(value)
    }
  }, [])

  const setThemeMode = React.useCallback(
    (value: ThemeMode | ((prevValue: ThemeMode) => ThemeMode)) => {
      if (isFunction<(prevValue: ThemeMode) => ThemeMode>(value)) {
        setThemeModeState((prevValue) => value(prevValue))
      } else {
        setThemeModeState(value)
      }
    },
    [],
  )

  const applyTheme = React.useCallback(
    (theme?: ThemeType) => {
      if (!theme) return

      const enable = disableTransitionOnChange ? disableAnimation(nonce) : null

      const { documentElement } = document

      const { className, dataAttr } = attributeToUpdate(themeAttribute)

      if (className) updateElementClassList(documentElement, theme, availableThemes)

      updateElementDataAttribute(documentElement, dataAttr)

      enable?.()
    },
    [nonce],
  )

  const applyThemeMode = React.useCallback(
    (themeMode?: ThemeMode) => {
      let resolved = themeMode
      if (!resolved) return

      // If theme mode is 'system', resolve it before setting themeMode
      if (themeMode === 'system' && enableSystem) {
        resolved = getSystemThemeMode()
      }

      const enable = disableTransitionOnChange ? disableAnimation(nonce) : null
      const { documentElement } = document

      const { className, dataAttr } = attributeToUpdate(themeModeAttribute)

      if (className) updateElementClassList(documentElement, resolved, Object.values(THEME_MODES))

      updateElementDataAttribute(documentElement, dataAttr)

      if (enableColorScheme) {
        const fallback = Object.values<string>(THEME_MODES).includes(defaultThemeMode)
          ? defaultThemeMode
          : null
        const colorScheme = Object.values<string>(THEME_MODES).includes(resolved)
          ? resolved
          : fallback

        documentElement.style.colorScheme = colorScheme ?? 'normal'
      }

      enable?.()
    },
    [nonce],
  )

  const handleMediaQuery = React.useCallback(
    (event: MediaQueryListEvent | MediaQueryList) => {
      const resolved = getSystemThemeMode(event)
      setResolvedThemeMode(resolved)

      if (themeMode === 'system' && enableSystem && !forcedThemeMode) {
        applyThemeMode('system')
      }
    },
    [themeMode, forcedThemeMode],
  )

  // Always listen to System preference
  React.useEffect(() => {
    if (globalThis.window === undefined) {
      return () => {}
    }

    const media = globalThis.window.matchMedia(DARK_MEDIA_QUERY)

    // Intentionally use deprecated listener methods to support iOS & old browsers
    media.addEventListener('change', handleMediaQuery)
    handleMediaQuery(media)

    return () => {
      media.removeEventListener('change', handleMediaQuery)
    }
  }, [handleMediaQuery])

  // Whenever theme or forcedTheme changes, apply it
  React.useEffect(() => {
    applyTheme(forcedTheme ?? theme)
  }, [forcedTheme, theme])

  // Whenever themeMode or forcedThemeMode changes, apply it
  React.useEffect(() => {
    applyThemeMode(forcedThemeMode ?? themeMode)
  }, [forcedThemeMode, themeMode])

  const providerValue = React.useMemo<ThemeContextValue>(
    () => ({
      availableThemes,
      forcedTheme,
      forcedThemeMode,
      resolvedThemeMode: themeMode === 'system' ? resolvedThemeMode : themeMode,
      setTheme,
      setThemeMode,
      systemThemeMode: enableSystem ? resolvedThemeMode : undefined,
      theme,
      themeMode,
    }),
    [
      availableThemes,
      forcedTheme,
      forcedThemeMode,
      resolvedThemeMode,
      setTheme,
      setThemeMode,
      theme,
      themeMode,
      enableSystem,
    ],
  )

  return (
    <ThemeContext.Provider value={providerValue}>
      <ThemeScript
        {...{
          availableThemes,
          defaultThemeMode,
          enableColorScheme,
          enableSystem,
          forcedTheme,
          forcedThemeMode,
          nonce,
          scriptProps,
          themeAttribute,
          themeModeAttribute,
          themeModeStorageKey,
          themeStorageKey,
        }}
      />

      {children}
    </ThemeContext.Provider>
  )
}

export const ThemeProvider = (props: ThemeProviderProps) => {
  const context = React.useContext(ThemeContext)

  // Ignore nested context providers, just passthrough children
  if (context) return props.children

  return <Theme {...props} />
}

// Re-export types
export type * from './types'
