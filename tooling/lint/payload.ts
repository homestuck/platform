import type { OxlintOverride } from 'vite-plus/lint'

export const payloadOxlintOverrides = {
  jsPlugins: [{ name: 'payload', specifier: 'oxlint-plugin-payload' }],
  rules: {
    'payload/no-find-without-depth': 'error',
    'payload/no-find-without-select': 'error',
    'payload/no-missing-override-access': 'error',
    'payload/prefer-explicit-populate': 'error',
    'payload/require-user-with-override-false': 'error',
  },
} satisfies Omit<OxlintOverride, 'files'>
