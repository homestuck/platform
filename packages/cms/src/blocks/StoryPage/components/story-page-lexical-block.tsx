'use client'

import type { StoryPageBlock as StoryPageBlockProps } from '#payload.types'
import type { LexicalBlockClientProps } from '@payloadcms/richtext-lexical'

import { useBlockComponentContext } from '@payloadcms/richtext-lexical/client'
import { RenderFields } from '@payloadcms/ui'

import { Card } from '@homestuck/ui/card'

export const StoryPageLexicalBlock: React.FC<StoryPageBlockProps> = () => {
  const { BlockCollapsible, EditButton, formSchema } = useBlockComponentContext()

  return (
    <Card style={{ backgroundColor: 'var(--secondary)' }}>
      <RenderFields
        fields={formSchema}
        forceRender
        parentIndexPath=""
        parentPath=""
        parentSchemaPath=""
        permissions
        readOnly={false}
      />
    </Card>
  )
}
