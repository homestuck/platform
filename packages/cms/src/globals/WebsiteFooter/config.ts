import type { GlobalConfig } from 'payload'

import { authenticatedAccess } from '#access/authenticated'
import { everyoneAccess } from '#access/everyone'
import { t } from '#i18n'

export const WebsiteFooter = {
  access: {
    read: everyoneAccess,
    readVersions: everyoneAccess,
    update: authenticatedAccess,
    validate: authenticatedAccess,
  },
  admin: {
    group: 'Website Configuration',
  },
  authorship: false,
  fields: [
    {
      blocks: ['navigationMenu'],
      name: 'layout',
      type: 'blocks',
    },
  ],
  label: t('globals:website-footer:label'),
  slug: 'website-footer',
} satisfies GlobalConfig
