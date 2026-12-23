'use client'

import type { ThemeProviderProps, UseThemeProps } from './types'

import Script from 'next/script'
import React from 'react'

import { useLocalStorage } from '#hooks/useLocalStorage'

import { disableAnimation } from './helpers/disableAnimation'
import { script } from './script'

const ThemeContext = React.createContext<UseThemeProps | undefined>(undefined)

const defaultContext: UseThemeProps = { setTheme: (_) => {} }

// oxlint-disable-next-line react/display-name
export const ThemeScript = React.memo(
  ({
    storageKey,
    dataAttribute,
    defaultTheme,
    nonce,
    scriptProps,
  }: Omit<ThemeProviderProps, 'children'> & { defaultTheme: string }) => {
    const scriptArgs = JSON.stringify([storageKey, defaultTheme, dataAttribute]).slice(1, -1)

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

export const useTheme = () => React.useContext(ThemeContext) ?? defaultContext

const Theme = ({
  disableTransitionOnChange = false,
  forcedTheme,
  dataAttribute = 'data-theme',
  storageKey = 'theme',
  defaultTheme = 'default',
  children,
  nonce,
  scriptProps,
}: ThemeProviderProps) => {
  const [theme, setTheme] = useLocalStorage<string>(storageKey, defaultTheme)

  const applyTheme = React.useCallback(
    (theme?: string) => {
      if (!theme) return

      const enable = disableTransitionOnChange ? disableAnimation(nonce) : null
      const { documentElement } = document

      documentElement.setAttribute(dataAttribute, theme)

      enable?.()
    },
    [nonce, dataAttribute, disableTransitionOnChange],
  )

  // localStorage event handling
  React.useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return
      }

      // If default theme set, use it if localstorage === null (happens on local storage manual deletion)
      if (event.newValue) {
        setTheme(event.newValue) // Direct state update to avoid loops
      } else {
        setTheme(defaultTheme)
      }
    }

    globalThis.window.addEventListener('storage', handleStorage)
    return () => globalThis.window.removeEventListener('storage', handleStorage)
  }, [setTheme])

  // Whenever theme or forcedTheme changes, apply it
  React.useEffect(() => {
    applyTheme(forcedTheme ?? theme)
  }, [forcedTheme, theme])

  const providerValue = React.useMemo(
    () => ({
      forcedTheme,
      setTheme,
      theme,
    }),
    [forcedTheme, setTheme, theme],
  )

  return (
    <ThemeContext.Provider value={providerValue}>
      <ThemeScript
        {...{
          dataAttribute,
          defaultTheme,
          nonce,
          scriptProps,
          storageKey,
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
export type { ThemeProviderProps, UseThemeProps } from './types'
