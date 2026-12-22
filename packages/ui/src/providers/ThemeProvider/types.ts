import * as React from 'react'

type DataAttribute = `data-${string}`

type ScriptProps = React.DetailedHTMLProps<
  React.ScriptHTMLAttributes<HTMLScriptElement>,
  HTMLScriptElement
>

export type UseThemeProps = {
  /**
   * Forced theme name for the current page
   */
  forcedTheme?: string | undefined
  /**
   * Update the theme
   */
  setTheme: React.Dispatch<React.SetStateAction<string>>
  /**
   * Active theme
   */
  theme?: string | undefined
}

export type ThemeProviderProps = {
  /**
   * Forced theme name for the current page
   */
  forcedTheme?: string | undefined
  /**
   * Disable all CSS transitions when switching themes
   */
  disableTransitionOnChange?: boolean | undefined
  /**
   * Key used to store theme setting in localStorage
   */
  storageKey?: string | undefined
  /**
   * Default theme to use
   */
  defaultTheme?: string | undefined
  /**
   * HTML attribute modified based on the active theme. Accepts `data-*` (meaning any data
   * attribute, `data-mode`, `data-color`, etc.)
   */
  dataAttribute?: DataAttribute | undefined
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
  NonNullable<ThemeProviderProps['storageKey']>,
  NonNullable<ThemeProviderProps['defaultTheme']>,
  NonNullable<ThemeProviderProps['dataAttribute']>,
]
