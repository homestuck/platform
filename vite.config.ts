import { defineConfig } from 'vite-plus'

import oxfmtConfig from '@homestuck/oxfmt-config'
import oxlintConfig from '@homestuck/oxlint-config'

export default defineConfig({
  fmt: {
    ...oxfmtConfig,
    ignorePatterns: [...oxfmtConfig.ignorePatterns, 'apps/web/src/app/(payload)/**'],
  },
  lint: {
    ...oxlintConfig,
    ignorePatterns: [...oxlintConfig.ignorePatterns, 'apps/web/src/app/(payload)/**'],
    options: { reportUnusedDisableDirectives: 'warn', typeAware: true, typeCheck: true },
    overrides: [
      {
        files: ['packages/cms/src/**'],
        jsPlugins: [{ name: 'payload', specifier: 'oxlint-plugin-payload' }],
        rules: {
          'payload/no-find-without-depth': 'error',
          'payload/no-find-without-select': 'error',
          'payload/no-missing-override-access': 'error',
          'payload/prefer-explicit-populate': 'error',
          'payload/require-user-with-override-false': 'error',
          'unicorn/filename-case': [
            'error',
            {
              case: 'camelCase',
              ignore: ['^.*DOM.*$', '^.*URL.*$', '^.*CSS.*$', '^.*HTML.*$', '^.*Component.tsx$'],
            },
          ],
        },
      },
      {
        files: ['packages/cms/src/**/components/**'],
        rules: {
          'unicorn/filename-case': [
            'error',
            {
              case: 'kebabCase',
              ignore: ['^.*DOM.*$', '^.*URL.*$'],
            },
          ],
        },
      },
      {
        files: ['packages/ui/src/components/**'],
        rules: { 'shadcn/no-restyle': 'off' },
      },
    ],
  },
  run: {
    tasks: {
      check: 'vp check',
    },
  },
  staged: {
    '*': 'vp check --fix',
  },
})
