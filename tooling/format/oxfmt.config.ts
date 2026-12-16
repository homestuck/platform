import type { UserConfig } from 'vite-plus'

type OxfmtConfig = NonNullable<UserConfig['fmt']>

/**
 * @todo Add 'prettier-plugin-sort-json' compatibility when available
 *   {@link https://github.com/oxc-project/oxc/issues/21644}
 * @todo Add '@prettier/plugin-xml' compatibility when available
 *   {@link https://github.com/oxc-project/oxc/issues/18035}
 */
export default {
  arrowParens: 'always',
  associations: [],
  astro: false,
  bracketSameLine: true,
  bracketSpacing: true,
  embeddedLanguageFormatting: 'auto',
  endOfLine: 'lf',
  experimentalOperatorPosition: 'end',
  htmlWhitespaceSensitivity: 'css',
  ignorePatterns: [
    'pnpm-workspace.yaml',
    '**/src/payload.types.ts', // Auto-generated PayloadCMS typedef file
    '**/src/app/(payload)/', // Auto-generated PayloadCMS admin panel directory
  ],
  insertFinalNewline: true,
  jsdoc: {
    addDefaultToDescription: true,
    bracketSpacing: false,
    capitalizeDescriptions: true,
    commentLineStrategy: 'multiline',
    descriptionTag: false,
    descriptionWithDot: false,
    keepUnparsableExampleIndent: false,
    lineWrappingStyle: 'greedy',
    preferCodeFences: false,
    separateReturnsFromParam: false,
    separateTagGroups: false,
  },
  jsxSingleQuote: false,
  objectWrap: 'preserve',
  overrides: [],
  printWidth: 100,
  proseWrap: 'always',
  quoteProps: 'as-needed',
  semi: false,
  singleAttributePerLine: false,
  singleQuote: true,
  sortImports: {
    customGroups: [
      {
        elementNamePattern: ['react', 'react-**', '@react-**'],
        groupName: 'react-libs',
      },
      {
        elementNamePattern: ['next', 'next/**', 'next-**'],
        groupName: 'next-libs',
      },
      {
        elementNamePattern: ['@homestuck/**', '@homestuck-**'],
        groupName: 'workspace-libs',
      },
    ],
    groups: [
      'type',
      ['react-libs', 'next-libs'],
      'builtin',
      'external',
      'workspace-libs',
      ['internal', 'subpath'],
      ['parent', 'sibling', 'index'],
      'style',
      'unknown',
    ],
    ignoreCase: true,
    internalPattern: ['~/', '@/', '#'],
    newlinesBetween: true,
    order: 'asc',
    partitionByComment: false,
    partitionByNewline: false,
    sortSideEffects: false,
  },
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: {
    attributes: ['class', 'className', 'ngClass', 'class:list'],
    config: undefined,
    functions: ['clsx', 'cn', 'cva', 'tw', 'twMerge'],
    preserveDuplicates: false,
    preserveWhitespace: false,
    stylesheet: undefined,
  },
  svelte: false,
  tabWidth: 2,
  trailingComma: 'all',
  useTabs: false,
  vueIndentScriptAndStyle: false,
} as const satisfies OxfmtConfig
