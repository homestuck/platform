import type { ThemeScriptProps } from './types'

type ThemeScript = (...args: ThemeScriptProps) => void

export const script: ThemeScript = (
  storageKey,
  defaultThemeMode,
  enableSystem,
  enableColorScheme,
) => {
  const { documentElement } = document
  const systemThemes = new Set(['light', 'dark'])
  const themeModes = ['light', 'dark', 'system']

  function updateDOM(themeMode: string) {
    documentElement.classList.remove(...themeModes)
    documentElement.classList.add(themeMode)

    setColorScheme(themeMode)
  }

  function setColorScheme(themeMode: string) {
    if (enableColorScheme && systemThemes.has(themeMode)) {
      documentElement.style.colorScheme = themeMode
    }
  }

  // oxlint-disable-next-line unicorn/consistent-function-scoping
  function getSystemThemeMode() {
    // oxlint-disable-next-line unicorn/prefer-global-this
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  try {
    const themeMode = localStorage.getItem(storageKey) ?? defaultThemeMode
    const isSystem = enableSystem && themeMode === 'system'
    const resolvedThemeMode = isSystem ? getSystemThemeMode() : themeMode
    updateDOM(resolvedThemeMode)
  } catch {
    //
  }
}
