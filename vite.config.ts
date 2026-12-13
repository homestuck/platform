import { defineConfig } from 'vite-plus'

import oxfmtConfig from '@homestuck/format-config'
import oxlintConfig from '@homestuck/lint-config'

import { nextOxlintOverrides } from './tooling/lint/next'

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
        },
      },
      {
        files: ['apps/design-system', 'apps/web/**', 'packages/cms/**', 'packages/ui/**'],
        ...nextOxlintOverrides,
        rules: {
          ...nextOxlintOverrides.rules,
          // Temporarily disabling these rules
          'jsx-a11y/anchor-is-valid': 'off',
          'jsx-a11y/click-events-have-key-events': 'off',
          'jsx-a11y/interactive-supports-focus': 'off',
          'jsx-a11y/no-noninteractive-element-interactions': 'off',
          'jsx-a11y/prefer-tag-over-role': 'off',
          'nextjs/inline-script-id': 'off',
          'react-perf/jsx-no-new-array-as-prop': 'off',
          'react-perf/jsx-no-new-function-as-prop': 'off',
          'react-perf/jsx-no-new-object-as-prop': 'off',
          'react-you-might-not-need-an-effect/no-derived-state': 'off',
          'react-you-might-not-need-an-effect/no-external-store-subscription': 'off',
          'react/exhaustive-deps': 'off',
          'react/exhaustive-effect-dependencies': 'off',
          'react/jsx-no-constructed-context-values': 'off',
          'react/memo-dependencies': 'off',
          'react/no-array-index-key': 'off',
          'react/no-object-type-as-default-prop': 'off',
          'react/set-state-in-effect': 'off',
        },

        // rules: { 'shadcn/no-restyle': 'off' },
      },
      // Enforce kebab case filenames within component libraries
      {
        files: ['{packages,apps}/**/components/**'],
        rules: {
          'unicorn/filename-case': [
            'error',
            {
              case: 'kebabCase',
              ignore: ['^.*DOM.*$', '^.*URL.*$', '^.*CSS.*$', '^.*HTML.*$'],
            },
          ],
        },
      },
    ],
    rules: {
      ...oxlintConfig.rules,
      // Temporarily disabling these rules
      'jsdoc/require-param': 'off',
      'jsdoc/require-param-description': 'off',
      'jsdoc/require-param-type': 'off',
      'jsdoc/require-returns': 'off',
      'jsdoc/require-returns-description': 'off',
      'jsdoc/require-returns-type': 'off',
      'max-depth': 'off',
      'no-useless-return': 'off',
      'promise/always-return': 'off',
      'require-unicode-regexp': 'off',
      'typescript/strict-void-return': 'off',
    },
  },
  run: {
    tasks: {
      check: 'vp check',
    },
  },
  staged: {
    '*': 'vp check',
    // '*': 'vp check --fix',
  },
  // test: {
  //   projects: [
  //     'apps/*',
  //     'packages/*',
  //     // {
  //     //   extends: true,
  //     //   plugins: [
  //     //     // The plugin will run tests for the stories defined in your Storybook config
  //     //     // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
  //     //     storybookTest({ configDir: path.join(import.meta.dirname, 'apps/design-system-v2/.storybook') }),
  //     //   ],
  //     //   test: {
  //     //     name: 'storybook',
  //     //     browser: {
  //     //       enabled: true,
  //     //       headless: true,
  //     //       provider: playwright({}),
  //     //       instances: [{ browser: 'chromium' }],
  //     //     },
  //     //   },
  //     // }
  //   ],
  // },
} as const)
