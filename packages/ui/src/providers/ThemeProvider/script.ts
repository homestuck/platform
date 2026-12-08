// oxlint-disable unicorn/no-array-for-each unicorn/prefer-global-this unicorn/consistent-function-scoping
import type { ThemeScriptProps } from './types'

type ThemeScriptPropsRequired = Required<ThemeScriptProps>

type ThemeScriptArgs = readonly [
  ThemeScriptProps['availableThemes'],
  ThemeScriptPropsRequired['defaultThemeMode'],
  ThemeScriptPropsRequired['enableColorScheme'],
  ThemeScriptPropsRequired['enableSystem'],
  ThemeScriptProps['forcedTheme'],
  ThemeScriptProps['forcedThemeMode'],
  ThemeScriptPropsRequired['themeAttribute'],
  ThemeScriptPropsRequired['themeModeAttribute'],
  ThemeScriptPropsRequired['themeStorageKey'],
  ThemeScriptPropsRequired['themeModeStorageKey'],
]

type ThemeScript = (...args: ThemeScriptArgs) => void

export const script: ThemeScript = (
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
) => {
  const el = document.documentElement
  const systemThemes = ['light', 'dark']

  function updateDOM(theme?: string, themeMode?: string) {
    if (typeof theme === 'string') {
      const themeAttributes = Array.isArray(themeAttribute)
        ? themeAttribute
        : themeAttribute
          ? [themeAttribute]
          : []

      themeAttributes.forEach((attr) => {
        const isClass = attr === 'class'
        if (
          isClass &&
          availableThemes &&
          availableThemes?.length > 0 &&
          availableThemes.includes(theme)
        ) {
          el.classList.remove(...availableThemes)
          el.classList.add(theme)
        } else {
          el.setAttribute(attr, theme)
        }
      })
    }

    if (typeof themeMode === 'string') {
      const themeModeAttributes = Array.isArray(themeModeAttribute)
        ? themeModeAttribute
        : themeModeAttribute
          ? [themeModeAttribute]
          : []

      themeModeAttributes.forEach((attr) => {
        const isClass = attr === 'class'
        if (isClass && systemThemes.includes(themeMode)) {
          el.classList.remove(...systemThemes)
          el.classList.add(themeMode)
        } else {
          el.setAttribute(attr, themeMode)
        }
      })
      setColorScheme(themeMode)
    }
  }

  function setColorScheme(themeMode: string) {
    if (enableColorScheme && systemThemes.includes(themeMode)) {
      el.style.colorScheme = themeMode
    }
  }

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  if (forcedTheme || forcedThemeMode) {
    updateDOM(forcedTheme, forcedThemeMode)
  } else {
    try {
      const themeName = localStorage.getItem(themeStorageKey)
      const themeModeName = localStorage.getItem(themeModeStorageKey) ?? defaultThemeMode
      const isSystem = enableSystem && themeModeName === 'system'
      const theme = themeName ?? undefined
      const themeMode = isSystem ? getSystemTheme() : themeModeName
      updateDOM(theme, themeMode)
    } catch {
      // Swallow error
    }
  }
}
