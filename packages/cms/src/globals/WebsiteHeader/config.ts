import type { GlobalConfig } from 'payload'

import { authenticatedAccess } from '#access/authenticated'
import { everyoneAccess } from '#access/everyone'
// import { inlineStylesField } from '#fields/inlineStyles'
import { revalidateGlobal } from '#hooks/revalidateGlobal'
import { t } from '#i18n'

import { WEBSITE_HEADER_DESCRIPTION_COMPONENT_PATH } from './constants'

// const sidebarFieldsGroup: UnnamedGroupField = {
//   admin: {
//     position: 'sidebar',
//   },
//   fields: [
//     {
//       fields: [
//         inlineStylesField({
//           overrides: {
//             label: false,
//           },
//         }),
//       ],
//       label: t('fields:inlineStyles:label'),
//       type: 'collapsible',
//     },
//   ],
//   type: 'group',
// } as const

export const WebsiteHeader = {
  access: {
    read: everyoneAccess,
    readVersions: everyoneAccess,
    update: authenticatedAccess,
    validate: authenticatedAccess,
  },
  admin: {
    components: {
      Description: {
        clientProps: {
          translationKey: 'globals:website-header:description',
        },
        path: WEBSITE_HEADER_DESCRIPTION_COMPONENT_PATH,
      },
    },
    group: 'Website Configuration',
    preview: (_doc) => '/preview?global=website-header',
  },
  authorship: false,
  fields: [
    {
      blocks: ['navigationMenu'],
      name: 'layout',
      type: 'blocks',
    },
    // sidebarFieldsGroup,
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
  label: t('globals:website-header:label'),
  slug: 'website-header',
} satisfies GlobalConfig
