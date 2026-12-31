import type { CollectionConfig } from 'payload'

import { authenticatedAccess } from '#access/authenticated'
import { publishedDocumentAccess } from '#access/publishedDocument'
import { t } from '#i18n'

export const Assets = {
  access: {
    create: authenticatedAccess,
    delete: authenticatedAccess,
    read: publishedDocumentAccess,
    readVersions: authenticatedAccess,
    unlock: authenticatedAccess,
    update: authenticatedAccess,
    validate: authenticatedAccess,
  },
  admin: {
    group: 'Uploads',
  },
  authorship: false,
  fields: [
    {
      admin: {
        components: {
          Field: {
            clientProps: {
              relationTo: ['folders', 'stories'],
            },
            path: '@homestuck/cms/admin/components/parent-field#ParentField',
          },
        },
      },
      hasMany: false,
      name: 'parent',
      relationTo: ['folders', 'stories'],
      type: 'relationship',
    },
  ],
  // hierarchy: {
  //   admin: {
  //     injectSidebarTab: false,
  //   },
  //   parentFieldName: 'parent',
  // },
  labels: {
    plural: t('collections:assets:labelPlural'),
    singular: t('collections:assets:labelSingular'),
  },
  slug: 'assets',
  upload: {
    crop: false,
    disableLocalStorage: true,
    filenameCompoundIndex: ['prefix', 'filename'],
    focalPoint: false,
  },
  versions: {
    drafts: {
      schedulePublish: true,
      validate: true,
    },
  },
} as const satisfies CollectionConfig<'assets'>
