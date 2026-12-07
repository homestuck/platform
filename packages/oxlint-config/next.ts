import type { OxlintOverride } from 'vite-plus/lint'

import { jsxAllyRules } from '#rules/jsx-a11y'
import { nextRules } from '#rules/next'
import { reactRules } from '#rules/react'
import { reactYouMightNotNeedAnEffectRules } from '#rules/react-you-might-not-need-an-effect'

export default {
  jsPlugins: ['eslint-plugin-react-you-might-not-need-an-effect'],
  plugins: ['jsx-a11y', 'react', 'nextjs'],
  rules: {
    ...reactRules,
    ...reactYouMightNotNeedAnEffectRules,
    ...jsxAllyRules,
    ...nextRules,
  },
} as const satisfies Omit<OxlintOverride, 'files'>
