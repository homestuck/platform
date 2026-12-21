import type { BlockElement } from '#blocks/types'
import type { NavigationMenuBlock as NavigationMenuBlockProps } from '#payload.types'

import { NavigationMenu as NavigationMenuPrimitive } from '@homestuck/ui/navigation-menu'

import { BlocksRenderer } from '#blocks'

export const NavigationMenuBlock: BlockElement<NavigationMenuBlockProps> = ({ content }) =>
  content ? (
    <NavigationMenuPrimitive>
      <p>This is a test header!!!</p>
      <BlocksRenderer blocks={content} />
    </NavigationMenuPrimitive>
  ) : null
