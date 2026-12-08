import type * as CONSTANTS from './constants'

import type React from 'react'

export type Theme = string

export type ThemeMode = (typeof CONSTANTS.THEME_MODES)[keyof typeof CONSTANTS.THEME_MODES]

export type DataAttribute = `data-${string}`

export type Attribute = DataAttribute | 'class'

type ScriptProps = Record<DataAttribute, unknown> &
  React.DetailedHTMLProps<React.ScriptHTMLAttributes<HTMLScriptElement>, HTMLScriptElement>

export type ThemeContextValue = {
  /**
   * Active theme name
   */
  theme?: Theme | undefined
  /**
   * Forced theme name for the current page
   */
  forcedTheme?: Theme | undefined
  /**
   * Available theme names to set
   */
  availableThemes?: Theme[] | undefined
  /**
   * Update the theme name
   */
  setTheme: React.Dispatch<React.SetStateAction<Theme>>
  /**
   * Active theme mode
   */
  themeMode?: ThemeMode
  /**
   * Forced theme mode for the current page
   */
  forcedThemeMode?: ThemeMode | undefined
  /**
   * If enableSystem is true, returns the System theme preference ("dark" or "light"), regardless
   * what the active theme is
   */
  systemThemeMode?: Exclude<ThemeMode, 'system'>
  /**
   * If `enableSystem` is true and the active theme mode is "system", this returns whether the
   * system preference resolved to "dark" or "light". Otherwise, identical to `themeMode`
   */
  resolvedThemeMode?: Exclude<ThemeMode, 'system'>
  /**
   * Update the theme mode
   */
  setThemeMode: React.Dispatch<React.SetStateAction<ThemeMode>>
}

type ThemeProps = {
  /**
   * Forced theme for the current page
   */
  forcedTheme?: Theme | undefined
  /**
   * Forced theme mode for the current page
   */
  forcedThemeMode?: ThemeMode | undefined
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
  themeStorageKey?: string | undefined
  /**
   * Key used to store theme mode setting in localStorage
   */
  themeModeStorageKey?: string | undefined
  /**
   * Default theme mode (for v0.0.12 and lower the default was light). If `enableSystem` is false,
   * the default theme mode is light
   */
  defaultThemeMode?: ThemeMode | undefined
  /**
   * Available theme names to set
   */
  availableThemes?: Theme[] | undefined
  /**
   * HTML attribute modified based on the active theme mode. Accepts `class`, `data-*` (meaning any
   * data attribute, `data-mode`, `data-color`, etc.), or an array which could include both
   */
  themeAttribute?: Attribute | Attribute[] | undefined
  /**
   * HTML attribute modified based on the active theme mode. Accepts `class`, `data-*` (meaning any
   * data attribute, `data-mode`, `data-color`, etc.), or an array which could include both
   */
  themeModeAttribute?: Attribute | Attribute[] | undefined
  /**
   * Nonce string to pass to the inline script and style elements for CSP headers
   */
  nonce?: string | undefined
  /**
   * Props to pass the inline script
   */
  scriptProps?: ScriptProps | undefined
}

export type ThemeProviderProps = ThemeProps & React.PropsWithChildren

export type ThemeScriptProps = ThemeProps
