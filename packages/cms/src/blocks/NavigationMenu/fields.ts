import { NavigationMenuDropdownBlock as dropdown } from './components/navigation-menu-dropdown-block'
import { NavigationMenuLinkBlock as link } from './components/navigation-menu-link-block'
import { NavigationMenuListBlock as list } from './components/navigation-menu-list-block'

// oxlint-disable-next-line typescript/no-explicit-any
export const navigationMenuFields: Partial<Record<'dropdown' | 'link' | 'list', React.FC<any>>> = {
  dropdown,
  link,
  list,
} as const
