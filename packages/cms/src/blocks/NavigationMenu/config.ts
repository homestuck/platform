import type { Block } from 'payload'

import { linkField } from '#fields/link'
import { richTextField } from '#fields/richText'
import { t } from '#i18n'

export const NavigationMenuLink = {
  fields: [
    linkField({
      referenceTypes: ['pages'],
    }),
  ],
  interfaceName: 'NavigationMenuLinkBlock',
  labels: {
    plural: t('blocks:navigationMenuLink:labelPlural'),
    singular: t('blocks:navigationMenuLink:labelSingular'),
  },
  slug: 'navigationMenuLink',
} as const satisfies Block

export const NavigationMenuDropdown = {
  fields: [
    richTextField({
      overrides: {
        name: 'trigger',
      },
    }),
    {
      blocks: [NavigationMenuLink],
      name: 'content',
      type: 'blocks',
    },
  ],
  interfaceName: 'NavigationMenuDropdownBlock',
  labels: {
    plural: t('blocks:navigationMenuDropdown:labelPlural'),
    singular: t('blocks:navigationMenuDropdown:labelSingular'),
  },
  slug: 'navigationMenuDropdown',
} as const satisfies Block

export const NavigationMenuList = {
  fields: [
    {
      blocks: [NavigationMenuLink, NavigationMenuDropdown],
      name: 'items',
      type: 'blocks',
    },
  ],
  interfaceName: 'NavigationMenuListBlock',
  labels: {
    plural: t('blocks:navigationMenuList:labelPlural'),
    singular: t('blocks:navigationMenuList:labelSingular'),
  },
  slug: 'navigationMenuList',
} as const satisfies Block

export const NavigationMenu = {
  fields: [
    {
      blocks: [NavigationMenuList],
      label: false,
      name: 'content',
      type: 'blocks',
    },
  ],
  interfaceName: 'NavigationMenuBlock',
  labels: {
    plural: t('blocks:navigationMenu:labelPlural'),
    singular: t('blocks:navigationMenu:labelSingular'),
  },
  slug: 'navigationMenu',
} as const satisfies Block
