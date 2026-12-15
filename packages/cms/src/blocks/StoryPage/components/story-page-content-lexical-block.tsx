'use client'

import type { LexicalBlockClientProps } from '@payloadcms/richtext-lexical'

import { useBlockComponentContext } from '@payloadcms/richtext-lexical/client'
import { RenderFields } from '@payloadcms/ui'

import { CardContent } from '@homestuck/ui/card'

export const StoryPageContentLexicalBlock: React.FC<LexicalBlockClientProps> = () => {
  const { BlockCollapsible, EditButton, formSchema } = useBlockComponentContext()

  return (
    <CardContent>
      <BlockCollapsible Actions={<EditButton />} disableBlockName removeButton={false}>
        <RenderFields
          fields={formSchema}
          forceRender
          parentIndexPath=""
          parentPath=""
          parentSchemaPath=""
          permissions
          readOnly={false}
        />
      </BlockCollapsible>
    </CardContent>
  )
}
