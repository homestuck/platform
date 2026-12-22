import type { CollectionConfig } from 'payload'

import { t } from '#i18n'

import { USERS_ICON_COMPONENT_PATH } from './constants'

export const Users: CollectionConfig = {
  access: {
    // admin: LoggedInAccess,
    // create: EveryoneAccess,
    // delete: LoggedInAccess,
    // read: LoggedInAccess,
    read: () => true,
    // update: (args) => GlobalAdminAccess(args) || SelfAccess(args),
  },
  admin: {
    components: {
      Icon: USERS_ICON_COMPONENT_PATH,
    },
    defaultColumns: ['displayName', 'email'],
    group: 'Access Control',
    useAsTitle: 'displayName',
  },
  auth: {
    lockTime: 1000 * 60 * 10, // 10 minutes
    maxLoginAttempts: 5,
    tokenExpiration: 60 * 60 * 2, // 2 hours
    verify: false,
  },
  fields: [
    {
      name: 'displayName',
      type: 'text',
    },
    {
      defaultValue: false,
      name: 'isGlobalAdmin',
      type: 'checkbox',
    },
  ],
  labels: {
    plural: t('collections:users:labelPlural'),
    singular: t('collections:users:labelSingular'),
  },
  slug: 'users',
  timestamps: true,
  versions: false,
} as const satisfies CollectionConfig<'users'>
