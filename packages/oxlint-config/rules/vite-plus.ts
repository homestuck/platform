import type { OxlintConfig } from 'vite-plus/lint'

export const vitePlusRules = {
  'vite-plus/prefer-vite-plus-imports': 'error',
} as const satisfies NonNullable<OxlintConfig['rules']>
