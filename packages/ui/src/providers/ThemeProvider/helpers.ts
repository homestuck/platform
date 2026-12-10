import type { DataAttribute, ThemeMode } from './types'

import { isHTMLDataAttribute } from '@homestuck/utils/isHTMLDataAttribute'

import { DARK_MEDIA_QUERY } from './constants'

export const getSystemThemeMode = (
  event?: MediaQueryList | MediaQueryListEvent,
): Exclude<ThemeMode, 'system'> => {
  if (globalThis.window === undefined) return 'light'
  event ??= globalThis.window.matchMedia(DARK_MEDIA_QUERY)
  return event.matches ? 'dark' : 'light'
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
  return typeof value === 'string' && ['light', 'dark', 'system'].includes(value)
}

export function updateElementDataAttribute(
  /**
   * The HTML element to update
   */
  element: HTMLElement,
  /**
   * The HTML attribute or array of HTML attributes to update
   */
  dataAttribute: DataAttribute | DataAttribute[],
  value?: string,
) {
  for (const attribute of Array.isArray(dataAttribute) ? dataAttribute : [dataAttribute]) {
    if (value) {
      element.setAttribute(attribute, value)
    } else {
      element.removeAttribute(attribute)
    }
  }
}

export function updateElementClassList(
  /**
   * The HTML element to update
   */
  element: HTMLElement,
  value?: string,
  listValues?: string[],
) {
  element.classList.remove(...(listValues ?? []))
  if (value) element.classList.add(value)
}

export function attributeToUpdate(attribute: string | string[]) {
  return Array.isArray(attribute)
    ? attribute.reduce<{ className: boolean; dataAttr: DataAttribute[] }>(
        ({ className, dataAttr: dataAttrs }, value) => ({
          className: className || value === 'class',
          dataAttr: isHTMLDataAttribute(value) ? [...dataAttrs, value] : dataAttrs,
        }),
        { className: false, dataAttr: [] },
      )
    : {
        className: attribute === 'class',
        dataAttr: isHTMLDataAttribute(attribute) ? [attribute] : [],
      }
}
