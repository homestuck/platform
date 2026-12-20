import type { Block } from 'payload'

export const ConditionalBlock = {
  admin: {
    disableBlockName: true,
    group: 'Content Blocks',
  },
  fields: [],
  interfaceName: 'ConditionalBlock',
  slug: 'conditionalBlock',
} as const satisfies Block
