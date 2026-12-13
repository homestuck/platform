import type { OxlintOverride } from 'vite-plus/lint'

export const reactOxlintOverrides = {
  jsPlugins: ['eslint-plugin-react-you-might-not-need-an-effect'],
  plugins: ['jsx-a11y', 'react', 'react-perf'],
  rules: {
    // #region JSX-A11y
    /* correctness */
    'jsx-a11y/interactive-supports-focus': [
      'error',
      {
        tabbable: ['button', 'checkbox', 'link', 'searchbox', 'spinbutton', 'switch', 'textbox'],
      },
    ],
    'jsx-a11y/label-has-associated-control': [
      'error',
      {
        depth: 3,
        labelAttributes: ['children'],
        labelComponents: ['FormLabel'],
      },
    ],
    'jsx-a11y/no-interactive-element-to-noninteractive-role': [
      'error',
      {
        canvas: ['img'],
        tr: ['none', 'presentation'],
      },
    ],
    'jsx-a11y/no-noninteractive-element-interactions': [
      'error',
      {
        alert: ['onKeyUp', 'onKeyDown', 'onKeyPress'],
        body: ['onError', 'onLoad'],
        dialog: ['onKeyUp', 'onKeyDown', 'onKeyPress'],
        handlers: [
          'onClick',
          'onError',
          'onLoad',
          'onMouseDown',
          'onMouseUp',
          'onKeyPress',
          'onKeyDown',
          'onKeyUp',
        ],
        iframe: ['onError', 'onLoad'],
        img: ['onError', 'onLoad'],
      },
    ],
    'jsx-a11y/no-noninteractive-element-to-interactive-role': [
      'error',
      {
        fieldset: ['radiogroup', 'presentation'],
        li: ['menuitem', 'menuitemradio', 'menuitemcheckbox', 'option', 'row', 'tab', 'treeitem'],
        ol: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
        table: ['grid'],
        td: ['gridcell'],
        ul: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
      },
    ],
    'jsx-a11y/no-noninteractive-tabindex': [
      'error',
      {
        allowExpressionValues: true,
        roles: ['tabpanel'],
        tags: [],
      },
    ],
    'jsx-a11y/no-static-element-interactions': [
      'error',
      {
        allowExpressionValues: true,
        handlers: ['onClick', 'onMouseDown', 'onMouseUp', 'onKeyPress', 'onKeyDown', 'onKeyUp'],
      },
    ],
    // #endregion

    // #region ReactJS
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
    'react/react-in-jsx-scope': 'off',
    // #endregion

    // #region React (Performance)
    /* perf */
    'react-perf/jsx-no-jsx-as-prop': 'off',
    // #endregion

    // #region react-you-might-not-need-an-effect
    'react-you-might-not-need-an-effect/no-adjust-state-on-prop-change': 'warn',
    'react-you-might-not-need-an-effect/no-chain-state-updates': 'warn',
    'react-you-might-not-need-an-effect/no-derived-state': 'warn',
    'react-you-might-not-need-an-effect/no-event-handler': 'warn',
    'react-you-might-not-need-an-effect/no-external-store-subscription': 'warn',
    'react-you-might-not-need-an-effect/no-initialize-state': 'warn',
    'react-you-might-not-need-an-effect/no-pass-data-to-parent': 'warn',
    'react-you-might-not-need-an-effect/no-pass-live-state-to-parent': 'warn',
    'react-you-might-not-need-an-effect/no-reset-all-state-on-prop-change': 'warn',
    // #endregion
  },
} satisfies Omit<OxlintOverride, 'files'>
