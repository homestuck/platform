import type { OxlintConfig } from 'vite-plus/lint'

export const reactRules = {
  /* correctness */
  'react/exhaustive-deps': 'warn',
  'react/incompatible-library': 'warn',

  /* pedantic */
  'react/display-name': 'error',
  'react/jsx-no-target-blank': 'error',
  'react/no-unescaped-entities': 'error',
  'react/rules-of-hooks': 'error',

  /* restriction */
  'react/no-unknown-property': 'error',
  'react/unsupported-syntax': 'warn',

  /* style */
  'react/function-component-definition': [
    'error',
    {
      namedComponents: ['arrow-function', 'function-declaration'],
      unnamedComponents: 'arrow-function',
    },
  ],

  /* suspicious */
  'react/jsx-no-comment-textnodes': 'error',
} as const satisfies NonNullable<OxlintConfig['rules']>
