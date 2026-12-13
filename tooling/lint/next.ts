import type { OxlintOverride } from 'vite-plus/lint'

import { reactOxlintOverrides } from './react'

export const nextOxlintOverrides = {
  jsPlugins: reactOxlintOverrides.jsPlugins,
  plugins: [...reactOxlintOverrides.plugins, 'nextjs'],
  rules: {
    ...reactOxlintOverrides.rules,
    // #region NextJS
    /* correctness */
    'nextjs/google-font-display': 'warn',
    'nextjs/google-font-preconnect': 'warn',
    'nextjs/next-script-for-ga': 'warn',
    'nextjs/no-async-client-component': 'warn',
    'nextjs/no-before-interactive-script-outside-document': 'warn',
    'nextjs/no-css-tags': 'warn',
    'nextjs/no-head-element': 'warn',
    'nextjs/no-img-element': 'warn',
    'nextjs/no-page-custom-font': 'warn',
    'nextjs/no-styled-jsx-in-document': 'warn',
    'nextjs/no-title-in-document-head': 'warn',
    'nextjs/no-typos': 'warn',
    'nextjs/no-unwanted-polyfillio': 'warn',
    // #endregion
  },
} satisfies Omit<OxlintOverride, 'files'>
