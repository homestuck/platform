import type { RichTextBlock as RichTextBlockProps } from '#payload.types'

import { RichText as CMSRichText } from '@homestuck/cms/components/rich-text'

export const RichTextBlock: React.FC<RichTextBlockProps> = ({ richText }) => {
  return (
    <div className={'w-full max-w-full px-8 antialiased @lg:w-lg'}>
      {richText && <CMSRichText data={richText} />}
    </div>
  )
}
