import type { BlockCatalog } from './types'

import { ArchiveBlock as archive } from './Archive/components/archive-block'
import { FormBlock as formBlock } from './Form/components/form-block'
import { NavigationMenuBlock as navigationMenu } from './NavigationMenu/components/navigation-menu-block'
import { NavigationMenuDropdownBlock as navigationMenuDropdown } from './NavigationMenu/components/navigation-menu-dropdown-block'
import { NavigationMenuLinkBlock as navigationMenuLink } from './NavigationMenu/components/navigation-menu-link-block'
import { NavigationMenuListBlock as navigationMenuList } from './NavigationMenu/components/navigation-menu-list-block'
import { RichTextBlock as richText } from './RichText/components/rich-text-block'
import { ScriptBlock as script } from './Script/components/script-block'
import { StoryPageBlock as storyPageBlock } from './StoryPage/components/story-page-block'

export const BLOCK_CATALOG = {
  archive,
  formBlock,
  navigationMenu,
  navigationMenuDropdown,
  navigationMenuLink,
  navigationMenuList,
  richText,
  script,
  storyPageBlock,
} as const satisfies Omit<
  BlockCatalog,
  'templateVariable' | 'storyPageHeader' | 'storyPageContent' | 'storyPageFooter'
>
