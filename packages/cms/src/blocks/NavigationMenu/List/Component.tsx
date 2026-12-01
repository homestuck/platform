import type { BlockElement } from '#blocks/types'
import type { NavigationMenuListBlock } from '#payload.types'

import { cn } from 'cn'

import { NavigationMenuDropdown } from '@homestuck/cms/blocks/NavigationMenu/Dropdown/Component'
import { NavigationMenuLink } from '@homestuck/cms/blocks/NavigationMenu/Link/Component'
import {
  NavigationMenuList as NavigationMenuListPrimitive,
  NavigationMenuItem,
} from '@homestuck/ui/navigation-menu'

export const NavigationMenuList: BlockElement<NavigationMenuListBlock> = ({ items }) =>
  items ? (
    <NavigationMenuListPrimitive className={cn('divide-x-1 divide-white')}>
      {items.map((item, index) => (
        <NavigationMenuItem key={item.id ?? index}>
          {item.blockType === 'navigationMenuDropdown' ? (
            <NavigationMenuDropdown {...item} />
          ) : item.blockType === 'navigationMenuLink' ? (
            <NavigationMenuLink {...item} />
          ) : null}
        </NavigationMenuItem>
      ))}
    </NavigationMenuListPrimitive>
  ) : null
