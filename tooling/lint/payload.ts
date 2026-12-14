import type { OxlintOverride } from 'vite-plus/lint'

export const payloadOxlintOverrides = {
  jsPlugins: [{ name: 'payload', specifier: 'oxlint-plugin-payload' }],
  rules: {
    'payload/no-find-without-depth': 'warn',
    'payload/no-find-without-select': 'warn',
    'payload/no-missing-override-access': 'warn',
    'payload/prefer-explicit-populate': 'warn',
    'payload/require-user-with-override-false': 'warn',
  },
} as const satisfies Omit<OxlintOverride, 'files'>
