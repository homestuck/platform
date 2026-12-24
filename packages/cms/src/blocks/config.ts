import type { Block, BlockSlug } from 'payload'

import { Archive } from './Archive/config'
import { Form } from './Form/config'
import { NavigationMenu } from './NavigationMenu/config'
import { RichText } from './RichText/config'
import { Script } from './Script/config'
import { StoryPage } from './StoryPage/config'
import { TemplateVariable } from './TemplateVariable/config'

export const blockConfigs = [
  Archive,
  Form,
  NavigationMenu,
  RichText,
  Script,
  StoryPage,
  TemplateVariable,
] as const satisfies Block[]

export const blockSlugs = blockConfigs.map<BlockSlug>((block) => block.slug)
