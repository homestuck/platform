import { StyleSheet } from '@homestuck/ui/style-sheet'
import { toKebabCase } from '@homestuck/utils/toKebabCase'

import { getCachedGlobal } from '#utils/getGlobal'

export async function WebsiteAppearance() {
  const { theme, typeset } = await getCachedGlobal('website-appearance')

  if (!theme) return null

  const { lightMode, darkMode } = theme
  // oxlint-disable sort-keys
  const stylesheet = {
    ':root': Object.fromEntries(
      Object.entries(lightMode).map(([key, value]) => [`--${toKebabCase(key)}`, value ?? '']),
    ),
    '.dark': Object.fromEntries(
      Object.entries(darkMode).map(([key, value]) => [`--${toKebabCase(key)}`, value ?? '']),
    ),
    '.typeset': Object.fromEntries(
      Object.entries(typeset).map(([key, value]) => [
        `--typeset-${toKebabCase(key)}`,
        Array.isArray(value) ? value.join(', ') : String(value),
      ]),
    ),
  }
  return <StyleSheet data={stylesheet} />
}
