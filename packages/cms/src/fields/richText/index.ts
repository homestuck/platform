import type { FeatureProviderServer, LexicalEditorArgs } from '@payloadcms/richtext-lexical'
import type { RichTextField as PayloadRichTextField } from 'payload'

import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { deepMerge } from 'payload'

export type RichTextField = (args?: Args) => PayloadRichTextField

type Args = {
  // oxlint-disable-next-line typescript/no-explicit-any
  editorFeaturesOverrides?: FeatureProviderServer<any, any, any>[]
  lexicalEditorOverrides?: Partial<LexicalEditorArgs>
  overrides?: Partial<PayloadRichTextField>
}

export const richTextField: RichTextField = ({
  editorFeaturesOverrides = [],
  lexicalEditorOverrides = {},
  overrides = {},
} = {}) =>
  deepMerge<PayloadRichTextField>(
    {
      admin: {},
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [...rootFeatures, ...editorFeaturesOverrides],
        ...lexicalEditorOverrides,
      }),
      label: false,
      localized: false,
      name: 'richText',
      type: 'richText',
    },
    overrides,
  )
