'use client'

import type { Theme as ThemeType, ThemeProviderProps, ThemeContextValue, ThemeMode } from './types'

import Script from 'next/script'
import * as React from 'react'

import { useLocalStorage } from '#hooks/useLocalStorage'

import { DARK_MEDIA_QUERY, THEME_MODES } from './constants'
import { disableAnimation, getSystemTheme, isThemeMode, updateElementAttribute } from './helpers'

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const context = React.useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}

const Theme = ({
  // themeAttribute = 'data-theme',
  themeModeAttribute = 'data-theme-mode',
  children,
  disableTransitionOnChange = false,
  enableSystem = true,
  defaultThemeMode = enableSystem ? 'system' : 'light',
  enableColorScheme = true,
  forcedTheme,
  nonce,
  themeStorageKey = 'theme',
  themeModeStorageKey = 'theme-mode',
  // oxlint-disable-next-line no-unused-vars
  scriptProps,
}: ThemeProviderProps) => {
  const [themeMode, setThemeModeState] = useLocalStorage<ThemeMode>(
    themeModeStorageKey,
    defaultThemeMode,
  )
  const [resolvedThemeMode, setResolvedThemeMode] = React.useState(() =>
    themeMode === 'system' ? getSystemTheme() : themeMode,
  )

  const [theme, setThemeState] = useLocalStorage<ThemeType>(themeStorageKey, 'default')

  const applyThemeMode = React.useCallback(
    (themeMode?: ThemeMode) => {
      let resolved = themeMode
      if (!resolved) return

      // If theme is system, resolve it before setting theme
      if (themeMode === 'system' && enableSystem) {
        resolved = getSystemTheme()
      }

      const enable = disableTransitionOnChange ? disableAnimation(nonce) : null
      const { documentElement } = document

      if (
        Array.isArray(themeModeAttribute)
          ? themeModeAttribute.includes('class')
          : themeModeAttribute === 'class'
      ) {
        documentElement.classList.remove(...Object.values(THEME_MODES))
        documentElement.classList.add(resolved)
      }

      updateElementAttribute(documentElement, themeModeAttribute, resolved)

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

  const setThemeMode = React.useCallback(
    (value: ThemeMode | ((prevState: ThemeMode) => ThemeMode)) => {
      if (typeof value === 'function') {
        setThemeModeState((prevThemeMode) => value(prevThemeMode))
      } else {
        setThemeModeState(value)
      }
    },
    [],
  )

  const setTheme = React.useCallback((value: ThemeType | ((prevState: ThemeType) => ThemeType)) => {
    if (typeof value === 'function') {
      setThemeState((prevTheme) => value(prevTheme))
    } else {
      setThemeState(value)
    }
  }, [])

  const handleMediaQuery = React.useCallback(
    (e: MediaQueryListEvent | MediaQueryList) => {
      const resolved = getSystemTheme(e)
      setResolvedThemeMode(resolved)

      if (themeMode === 'system' && enableSystem && !forcedTheme) {
        applyThemeMode('system')
      }
    },
    [themeMode, forcedTheme],
  )

  // Always listen to System preference
  React.useEffect(() => {
    const media = globalThis.window.matchMedia(DARK_MEDIA_QUERY)

    // Intentionally use deprecated listener methods to support iOS & old browsers
    media.addEventListener('change', handleMediaQuery)
    handleMediaQuery(media)

    return () => {
      media.removeEventListener('change', handleMediaQuery)
    }
  }, [handleMediaQuery])

  // localStorage event handling
  React.useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== themeStorageKey || e.key !== themeModeStorageKey) {
        return
      }

      // If default theme set, use it if localstorage === null (happens on local storage manual deletion)
      if (e.newValue && isThemeMode(e.newValue)) {
        setThemeModeState(e.newValue) // Direct state update to avoid loops
      } else {
        setThemeMode(defaultThemeMode)
      }
    }

    globalThis.window.addEventListener('storage', handleStorage)
    return () => {
      globalThis.window.removeEventListener('storage', handleStorage)
    }
  }, [setThemeMode])

  // Whenever theme or forcedTheme changes, apply it
  // React.useEffect(() => {
  //   applyTheme(forcedTheme ?? theme)
  // }, [forcedTheme, theme])

  const providerValue = React.useMemo<ThemeContextValue>(
    () => ({
      forcedTheme,
      resolvedThemeMode: themeMode === 'system' ? resolvedThemeMode : themeMode,
      setTheme,
      setThemeMode,
      systemTheme: enableSystem ? resolvedThemeMode : undefined,
      theme,
      themeMode,
    }),
    [theme, setTheme, themeMode, setThemeMode, forcedTheme, resolvedThemeMode, enableSystem],
  )

  return (
    <ThemeContext.Provider value={providerValue}>
      {/* <ThemeScript
        {...{
          forcedTheme,
          storageKey,
          attribute,
          enableSystem,
          enableColorScheme,
          defaultTheme,
          value,
          themes,
          nonce,
          scriptProps,
        }}
      /> */}

      {children}
    </ThemeContext.Provider>
  )
}

const _ThemeScript = React.memo(
  ({
    forcedTheme,
    themeModeAttribute,
    enableSystem,
    enableColorScheme,
    defaultTheme,
    nonce,
    scriptProps,
    themeModeStorageKey,
  }: Omit<ThemeProviderProps, 'children'> & { defaultTheme: string }) => {
    const scriptArgs = JSON.stringify([
      defaultTheme,
      forcedTheme,
      themeModeAttribute,
      themeModeStorageKey,
      enableSystem,
      enableColorScheme,
    ]).slice(1, -1)

    return (
      <Script nonce={nonce} {...scriptProps}>
        {`
      (const el = document.documentElement
      const systemThemes = ['light', 'dark']

      function updateDOM(theme: string) {
        const attributes = Array.isArray(attribute) ? attribute : [attribute]

        attributes.forEach(attr => {
          const isClass = attr === 'class'
          const classes = isClass && value ? themes.map(t => value[t] || t) : themes
          if (isClass) {
            el.classList.remove(...classes)
            el.classList.add(value && value[theme] ? value[theme] : theme)
          } else {
            el.setAttribute(attr, theme)
          }
        })

        setColorScheme(theme)
      }

      function setColorScheme(theme: string) {
        if (enableColorScheme && systemThemes.includes(theme)) {
          el.style.colorScheme = theme
        }
      }

      function getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      }

      if (forcedTheme) {
        updateDOM(forcedTheme)
      } else {
        try {
          const themeName = localStorage.getItem(storageKey) || defaultTheme
          const isSystem = enableSystem && themeName === 'system'
          const theme = isSystem ? getSystemTheme() : themeName
          updateDOM(theme)
        } catch (e) {
        // Swallow error
        }
      })(${scriptArgs})
      `}
      </Script>
    )
  },
)

export const ThemeProvider = (props: ThemeProviderProps) => {
  const context = React.useContext(ThemeContext)

  // Ignore nested context providers, just passthrough children
  if (context) return <>{props.children}</>

  return <Theme {...props} />
}

// export const ThemeScript = React.memo(
//   ({
//     forcedTheme,
//     storageKey,
//     attribute,
//     enableSystem,
//     enableColorScheme,
//     defaultTheme,
//     value,
//     themes,
//     nonce,
//     scriptProps,
//   }: Omit<ThemeProviderProps, 'children'> & { defaultTheme: string }) => {
//     const scriptArgs = JSON.stringify([
//       attribute,
//       storageKey,
//       defaultTheme,
//       forcedTheme,
//       themes,
//       value,
//       enableSystem,
//       enableColorScheme,
//     ]).slice(1, -1)

//     const scriptString = `(${String(script.toString())})(${scriptArgs})`

//     return (
//       <script
//         {...scriptProps}
//         suppressHydrationWarning
//         nonce={typeof window === 'undefined' ? nonce : ''}
//         dangerouslySetInnerHTML={{ __html: scriptString }}
//       />
//     )
//   },
// )

// Re-export types
export type * from './types'
