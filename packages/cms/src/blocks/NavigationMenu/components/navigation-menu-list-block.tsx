import type { BlockElement } from '#blocks/types'
import type { NavigationMenuListBlock as NavigationMenuListBlockProps } from '#payload.types'

import { cn } from 'cn'

import { NavigationMenuList, NavigationMenuItem } from '@homestuck/ui/navigation-menu'

import { NavigationMenuDropdownBlock } from './navigation-menu-dropdown-block'
import { NavigationMenuLinkBlock } from './navigation-menu-link-block'

export const NavigationMenuListBlock: BlockElement<NavigationMenuListBlockProps> = ({ items }) =>
  items ? (
    <NavigationMenuList className={cn('divide-x divide-white')}>
      {items.map((item, index) => (
        <NavigationMenuItem key={item.id ?? index}>
          {item.blockType === 'navigationMenuDropdown' ? (
            <NavigationMenuDropdownBlock {...item} />
          ) : item.blockType === 'navigationMenuLink' ? (
            <NavigationMenuLinkBlock {...item} />
          ) : null}
        </NavigationMenuItem>
      ))}
    </NavigationMenuList>
  ) : null
