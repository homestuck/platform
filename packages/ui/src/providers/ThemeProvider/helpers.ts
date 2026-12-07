import type { Attribute, ThemeMode } from './types'

import { DARK_MEDIA_QUERY } from './constants'

// export const getFromLocalStorage = <T extends string = string>(key: string, fallback?: T) => {
//   if (IS_SERVER) return undefined

//   try {
//     // oxlint-disable-next-line typescript/no-unsafe-type-assertion
//     const value = globalThis.localStorage.getItem(key)
//     if (value === null) throw `Value for '${key}' not found`
//     return value
//   } catch (error) {
//     // oxlint-disable-next-line no-console
//     console.error(error)
//   }
//   return fallback ?? undefined
// }

// /**
//  * @todo Refactor to replace with #hooks/useLocalStorage
//  */
// export const saveToLocalStorage = (key: string, value: string) => {
//   try {
//     globalThis.localStorage.setItem(key, value)
//   } catch (error) {
//     // oxlint-disable-next-line no-console
//     console.error(error)
//   }
// }

export const getSystemTheme = (
  e?: MediaQueryList | MediaQueryListEvent,
): Exclude<ThemeMode, 'system'> => {
  e ??= globalThis.window.matchMedia(DARK_MEDIA_QUERY)
  return e.matches ? 'dark' : 'light'
}

export const disableAnimation = (nonce?: string) => {
  const css = document.createElement('style')
  if (nonce) css.setAttribute('nonce', nonce)
  css.append(
    document.createTextNode(
      `*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`,
    ),
  )
  document.head.append(css)

  return () => {
    // Force restyle
    ;(() => globalThis.window.getComputedStyle(document.body))()

    // Wait for next tick before removing
    setTimeout(() => {
      // document.head.removeChild(css)
      css.remove()
    }, 1)
  }
}

export function isThemeMode(value?: unknown): value is ThemeMode {
  return typeof value == 'string' && ['light', 'dark', 'system'].includes(value)
}

export function updateElementAttribute(
  element: HTMLElement,
  attribute: Attribute | Attribute[],
  value?: string,
) {
  // const updateClass = Array.isArray(attribute) ? attribute.includes('class') : attribute === 'class'

  const dataAttributes = (Array.isArray(attribute) ? attribute : [attribute]).filter((attr) =>
    attr.startsWith('data-'),
  )

  for (const dataAttribute of dataAttributes) {
    if (value) {
      element.setAttribute(dataAttribute, value)
    } else {
      element.removeAttribute(dataAttribute)
    }
  }
}
