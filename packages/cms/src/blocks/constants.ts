import type { BlockComponent } from './types'
import type { BlockSlug } from 'payload'

import { ArchiveBlock } from './Archive/components/archive-block'
import { FormBlock } from './Form/components/form-block'
import { NavigationMenuBlock } from './NavigationMenu/components/navigation-menu-block'
import { RichTextBlock } from './RichText/components/rich-text-block'
import { ScriptBlock } from './Script/components/script-block'
import { StoryPageBlock } from './StoryPage/components/story-page-block'
import { TemplateVariableBlock } from './TemplateVariable/components/template-variable-block'

export const BLOCK_COMPONENT_MAP = new Map<BlockSlug, BlockComponent>([
  ['archive', ArchiveBlock],
  ['formBlock', FormBlock],
  ['navigationMenu', NavigationMenuBlock],
  ['richText', RichTextBlock],
  ['script', ScriptBlock],
  ['storyPageBlock', StoryPageBlock],
  ['templateVariable', TemplateVariableBlock],
] as const)
