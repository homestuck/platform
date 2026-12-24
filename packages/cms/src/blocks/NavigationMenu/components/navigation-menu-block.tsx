import type { NavigationMenuBlock as NavigationMenuBlockProps } from '#payload.types'

import { NavigationMenu as NavigationMenuPrimitive } from '@homestuck/ui/navigation-menu'

import { NavigationMenuListBlock } from './navigation-menu-list-block'

export const NavigationMenuBlock: React.FC<NavigationMenuBlockProps> = ({ content }) =>
  content ? (
    <NavigationMenuPrimitive>
      {content.map((item) => (
        <NavigationMenuListBlock key={item.id} {...item} />
      ))}
    </NavigationMenuPrimitive>
  ) : null
