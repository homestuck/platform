import type { BlockElement } from '#blocks/types'
import type { NavigationMenuLinkBlock } from '#payload.types'

import { Link as CMSLink } from '@homestuck/cms/components/link'
import * as UI from '@homestuck/ui/navigation-menu'

export const NavigationMenuLink: BlockElement<NavigationMenuLinkBlock> = ({ link }) => (
  <UI.NavigationMenuLink
    render={<CMSLink {...link} label={'Link!!'} />}
    className={UI.navigationMenuTriggerStyle({ className: 'py-0 underline h-auto' })}
  />
)
