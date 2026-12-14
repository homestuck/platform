import type { GlobalConfig } from 'payload'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import { authenticatedAccess } from '#access/authenticated'
import { everyoneAccess } from '#access/everyone'
import { revalidateGlobal } from '#hooks/revalidateGlobal'
import { t } from '#i18n'

export const WebsiteMetadata = {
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
      admin: {
        width: '40%',
      },
      hasMany: false,
      name: 'favicon',
      relationTo: 'icons',
      type: 'upload',
    },
    MetaTitleField({
      hasGenerateFn: false,
      overrides: {
        defaultValue: 'PayloadCMS Website',
        minLength: 1,
        required: true,
      },
    }),
    MetaDescriptionField({
      hasGenerateFn: false,
      overrides: {
        defaultValue: 'Default description for a PayloadCMS Website.',
        required: true,
      },
    }),
    MetaImageField({
      hasGenerateFn: false,
      overrides: {
        admin: {
          description: t('plugin-seo:imageDescription'),
        },
      },
      relationTo: 'assets',
    }),
    PreviewField({
      descriptionPath: 'meta.description',
      hasGenerateFn: true,
      titlePath: 'meta.title',
    }),
    OverviewField({
      descriptionPath: 'meta.description',
      imagePath: 'meta.image',
      titleOverrides: {
        minLength: 1,
      },
      titlePath: 'meta.title',
    }),
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
  label: t('globals:website-metadata:label'),
  slug: 'website-metadata',
  typescript: {
    interface: 'WebsiteMetadata',
  },
} satisfies GlobalConfig
