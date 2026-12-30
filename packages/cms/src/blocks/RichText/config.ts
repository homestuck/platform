import type { Block } from 'payload'

import { BlocksFeature } from '@payloadcms/richtext-lexical'

import { richTextField } from '#fields/richText'

export const RichText = {
  admin: {
    disableBlockName: true,
    group: 'Content Blocks',
  },
  fields: [
    richTextField({
      editorFeaturesOverrides: [
        BlocksFeature({
          blocks: [],
          inlineBlocks: ['templateVariable'],
        }),
      ],
      lexicalEditorOverrides: {
        admin: {
          hideInsertParagraphAtEnd: true,
        },
      },
      overrides: {
        label: false,
      },
    }),
  ],
  interfaceName: 'RichTextBlock',
  slug: 'richText',
} as const satisfies Block
