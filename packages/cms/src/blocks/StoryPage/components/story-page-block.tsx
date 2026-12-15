import type { BlockElement } from '#blocks/types'
import type { StoryPageBlock as StoryPageBlockProps } from '#payload.types'

import { Card } from '@homestuck/ui/card'

import { RichText } from '#components/rich-text'

export const StoryPageBlock: BlockElement<StoryPageBlockProps> = ({ layout }) => (
  <Card>{layout && <RichText data={layout} />}</Card>
)
