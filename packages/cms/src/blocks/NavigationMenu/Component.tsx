import type { BlockElement } from '#blocks/types'
import type { NavigationMenuBlock } from '#payload.types'

import { RenderBlocks } from '@homestuck/cms/blocks'
import { NavigationMenu as NavigationMenuPrimitive } from '@homestuck/ui/navigation-menu'

export const NavigationMenu: BlockElement<NavigationMenuBlock> = ({ content }) =>
  content ? (
    <NavigationMenuPrimitive>
      <RenderBlocks blocks={content} />
    </NavigationMenuPrimitive>
  ) : null
