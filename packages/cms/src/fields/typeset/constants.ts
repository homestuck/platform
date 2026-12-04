export const TYPESET_TEXT_MANY_TOKENS = ['fontBody', 'fontHeading', 'fontMono'] as const
export const TYPESET_TEXT_SINGLE_TOKENS = ['size', 'flow'] as const
export const TYPESET_NUMBER_TOKENS = ['leading'] as const

export const TYPESET_TOKENS = [
  ...TYPESET_TEXT_MANY_TOKENS,
  ...TYPESET_TEXT_SINGLE_TOKENS,
  ...TYPESET_NUMBER_TOKENS,
] as const
