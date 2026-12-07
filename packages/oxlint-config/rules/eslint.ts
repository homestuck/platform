import type { OxlintConfig } from 'vite-plus/lint'

export const eslintRules = {
  /* correctness */
  'no-unused-vars': [
    'warn',
    {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
    },
  ],
  'sort-keys': [
    'warn',
    'asc',
    {
      allowLineSeparatedGroups: true,
    },
  ],

  /* pedantic */
  'no-array-constructor': 'error',
  'no-case-declarations': 'error',
  'no-fallthrough': 'error',
  'no-prototype-builtins': 'error',
  'no-redeclare': 'error',

  /* restriction */
  'no-console': 'warn',
  'no-empty': 'error',
  'no-empty-function': [
    'error',
    {
      allow: ['arrowFunctions'],
    },
  ],
  'no-regex-spaces': 'error',
  'no-use-before-define': [
    'error',
    {
      classes: false,
      functions: false,
    },
  ],
  'no-var': 'error',

  /* style */
  'prefer-const': 'error',
  'prefer-regex-literals': 'error',
  'prefer-rest-params': 'error',
  'prefer-spread': 'error',

  /* suspicious */
  'no-shadow': 'off',
  'no-underscore-dangle': 'off',
  'no-useless-constructor': 'error',
} as const satisfies NonNullable<OxlintConfig['rules']>
