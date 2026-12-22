import type { THEME_MODES } from './constants'

import * as React from 'react'

export type ThemeMode = (typeof THEME_MODES)[keyof typeof THEME_MODES]

type ScriptProps = React.DetailedHTMLProps<
  React.ScriptHTMLAttributes<HTMLScriptElement>,
  HTMLScriptElement
>

export type UseThemeModeProps = {
  /**
   * Update the theme mode
   */
  setThemeMode: React.Dispatch<React.SetStateAction<ThemeMode>>
  /**
   * Active theme mode
   */
  themeMode?: ThemeMode | undefined
  /**
   * If `enableSystem` is true and the active theme is "system", this returns whether the system
   * preference resolved to "dark" or "light". Otherwise, identical to `themeMode`
   */
  resolvedThemeMode?: Exclude<ThemeMode, 'system'> | undefined
  /**
   * If enableSystem is true, returns the System theme mode preference ("dark" or "light"),
   * regardless what the active theme mode is
   */
  systemTheme?: Exclude<ThemeMode, 'system'> | undefined
}

export type ThemeModeProviderProps = {
  /**
   * Whether to switch between dark and light themes based on prefers-color-scheme
   */
  enableSystem?: boolean | undefined
  /**
   * Disable all CSS transitions when switching themes
   */
  disableTransitionOnChange?: boolean | undefined
  /**
   * Whether to indicate to browsers which color scheme is used (dark or light) for built-in UI like
   * inputs and buttons
   */
  enableColorScheme?: boolean | undefined
  /**
   * Key used to store theme setting in localStorage
   */
  storageKey?: string | undefined
  /**
   * Default theme mode (for v0.0.12 and lower the default was light). If `enableSystem` is false,
   * the default theme mode is light
   */
  defaultThemeMode?: ThemeMode | undefined
  /**
   * Nonce string to pass to the inline script and style elements for CSP headers
   */
  nonce?: string
  /**
   * Props to pass the inline script
   */
  scriptProps?: ScriptProps
} & React.PropsWithChildren

export type ThemeScriptProps = [
  NonNullable<ThemeModeProviderProps['storageKey']>,
  NonNullable<ThemeModeProviderProps['defaultThemeMode']>,
  ThemeModeProviderProps['enableSystem'],
  ThemeModeProviderProps['enableColorScheme'],
]
