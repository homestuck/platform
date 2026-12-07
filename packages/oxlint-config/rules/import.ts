import type { OxlintConfig } from 'vite-plus/lint'

export const importRules = {
  /* style */
  'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
  'import/first': 'error',
  'import/newline-after-import': 'error',
  'import/no-anonymous-default-export': 'warn',
  'import/no-duplicates': 'error',

  /* suspicious */
  'import/no-unassigned-import': [
    'warn',
    {
      allow: ['**/*.css'],
    },
  ],
} as const satisfies NonNullable<OxlintConfig['rules']>
