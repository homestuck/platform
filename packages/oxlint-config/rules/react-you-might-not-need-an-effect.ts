import reactYouMightNotNeedAnEffectPlugin from 'eslint-plugin-react-you-might-not-need-an-effect'

export const reactYouMightNotNeedAnEffectRules = {
  ...reactYouMightNotNeedAnEffectPlugin.configs.recommended.rules,
} as const
