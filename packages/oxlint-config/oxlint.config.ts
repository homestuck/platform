import type { OxlintConfig } from 'vite-plus/lint'

import { eslintRules } from '#rules/eslint'
import { importRules } from '#rules/import'
import { jsxAllyRules } from '#rules/jsx-a11y'
import { nextRules } from '#rules/next'
import { reactRules } from '#rules/react'
import { reactYouMightNotNeedAnEffectRules } from '#rules/react-you-might-not-need-an-effect'
import { regexpRules } from '#rules/regexp'
import { typescriptRules } from '#rules/typescript'
import { unicornRules } from '#rules/unicorn'
import { vitePlusRules } from '#rules/vite-plus'

export default {
  categories: {
    correctness: 'error',
    nursery: 'off',
    pedantic: 'off',
    perf: 'warn',
    restriction: 'off',
    style: 'off',
    suspicious: 'warn',
  },
  env: {
    browser: true,
    builtin: true,
    es2026: true,
    es6: true,
    node: true,
    'shared-node-browser': true,
  },
  ignorePatterns: [
    '.git/',
    '**/.next',
    '**/dist',
    '**/node_modules/',
    '**/next-env.d.ts',
    '**/pnpm-lock.yaml',
    'payload.types.ts',
  ],
  jsPlugins: [
    'eslint-plugin-regexp',
    '@shadcn/lint',
    { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' },
  ],
  options: {},
  overrides: [
    {
      files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts)'],
      jsPlugins: ['eslint-plugin-react-you-might-not-need-an-effect'],
      plugins: ['jsx-a11y', 'nextjs', 'react'],
      rules: {
        ...jsxAllyRules,
        ...nextRules,
        ...reactRules,
        ...reactYouMightNotNeedAnEffectRules,
      },
    },
  ],
  plugins: ['eslint', 'import', 'node', 'oxc', 'typescript', 'unicorn'],
  rules: {
    ...eslintRules,
    ...importRules,
    ...typescriptRules,
    ...unicornRules,
    ...regexpRules,
    ...vitePlusRules,
  },
  settings: {
    react: {
      defaultVersion: '19',
    },
    shadcn: {
      componentImports: ['^@homestuck/ui(/|$)'],
      ui: '@homestuck/ui',
      variantFunctions: ['variants'],
    },
  },
} as const satisfies OxlintConfig
