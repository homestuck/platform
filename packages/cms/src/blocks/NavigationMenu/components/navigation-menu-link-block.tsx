import type { NavigationMenuLinkBlock as NavigationMenuLinkBlockProps } from '#payload.types'

import { Link as CMSLink } from '@homestuck/cms/components/link'
import { NavigationMenuLink, navigationMenuTriggerStyle } from '@homestuck/ui/navigation-menu'

export const NavigationMenuLinkBlock: React.FC<NavigationMenuLinkBlockProps> = ({ link }) => (
  <NavigationMenuLink
    render={<CMSLink {...link} label={'Link!!'} />}
    className={navigationMenuTriggerStyle({ className: 'py-0 underline h-auto' })}
  />
)
