import type { CollectionConfig, UnnamedGroupField } from 'payload'

import { publishedAtField } from '#fields/publishedAt'
import { slugField } from '#fields/slug'
import { titleField } from '#fields/title'
import { typesetField } from '#fields/typeset'
import { t } from '#i18n'

import { TYPESET_PREVIEW_FIELD_COMPONENT_PATH } from './constants'
import { slugifyTypeset as slugify } from './helpers/slugifyTypeset'

const sidebarFieldsGroup: UnnamedGroupField = {
  admin: {
    position: 'sidebar',
  },
  fields: typesetField().fields,
  type: 'group',
} as const

export const Typesets = {
  fields: [
    sidebarFieldsGroup,
    {
      admin: {
        className: '**:[&.slug-field-component]:[--field-width:40%]',
      },
      fields: [
        titleField({
          overrides: {
            admin: {
              width: '40%',
            },
          },
        }),
        slugField({
          overrides: {
            admin: {
              width: '40%',
            },
            slugify,
          },
        }),
        publishedAtField({
          overrides: {
            admin: {
              width: '20%',
            },
          },
        }),
      ],
      type: 'row',
    },
    {
      fields: [
        {
          admin: {
            components: {
              Field: TYPESET_PREVIEW_FIELD_COMPONENT_PATH,
            },
            width: '50%',
          },
          name: 'typesetPreview',
          type: 'ui',
        },
      ],
      type: 'group',
    },
  ],
  labels: {
    plural: t('collections:typesets:labelPlural'),
    singular: t('collections:typesets:labelSingular'),
  },
  slug: 'typesets',
  versions: {
    drafts: {
      schedulePublish: true,
      validate: true,
    },
  },
} as const satisfies CollectionConfig<'typesets'>
