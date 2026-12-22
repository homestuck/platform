import type { ThemeScriptProps } from './types'

type ThemeScript = (...args: ThemeScriptProps) => void

export const script: ThemeScript = (storageKey, defaultTheme, dataAttribute) => {
  const { documentElement } = document

  function updateDOM(theme: string) {
    documentElement.setAttribute(dataAttribute, theme)
  }

  try {
    const theme = localStorage.getItem(storageKey) ?? defaultTheme
    updateDOM(theme)
  } catch {
    //
  }
}
