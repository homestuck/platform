import type { StoryPage } from '#payload.types'
import type {
  CollectionConfig,
  NamedTab,
  NumberField,
  UnnamedGroupField,
  UnnamedTab,
} from 'payload'

import { createFolderField } from 'payload'

import { authenticatedAccess } from '#access/authenticated'
import { draftDocumentAccess } from '#access/draftDocument'
import { everyoneAccess } from '#access/everyone'
import { globalAdminAccess } from '#access/globalAdmin'
import { createdByField } from '#fields/createdBy'
import { footerOverridesField } from '#fields/footerOverrides'
import { headerOverridesField } from '#fields/headerOverrides'
import { publishedAtField } from '#fields/publishedAt'
import { slugField } from '#fields/slug'
import { titleField } from '#fields/title'
import { updatedByField } from '#fields/updatedBy'
import { urlField } from '#fields/url'
import { validateIsInteger } from '#hooks/validateIsInteger'
import { t } from '#i18n'

import { STORY_PAGES_ICON_COMPONENT_PATH } from './constants'
import { populateDefaultValueFromTemplate } from './helpers/populateDefaultValueFromTemplate'
import { slugifyStoryPage } from './helpers/slugifyStoryPage'
import { populateComputedTitle } from './hooks/populateComputedTitle'

const layoutFieldsTab = {
  fields: [
    headerOverridesField({
      overrides: {
        admin: {
          condition: (data: Partial<StoryPage>) => Boolean(data?.enableLayoutOverrides),
        },
      },
    }),
    {
      fields: [
        {
          blocks: ['richText'],
          defaultValue: populateDefaultValueFromTemplate('header'),
          name: 'header',
          type: 'blocks',
        },
        {
          blocks: ['richText'],
          name: 'content',
          type: 'blocks',
        },
        {
          blocks: ['richText'],
          name: 'footer',
          type: 'blocks',
        },
      ],
      label: false,
      name: 'layout',
      type: 'group',
    },
    footerOverridesField({
      overrides: {
        admin: {
          condition: (data: Partial<StoryPage>) => Boolean(data?.enableLayoutOverrides),
        },
      },
    }),
  ],
  label: t('tabs:layout:label'),
} as const satisfies UnnamedTab

const navigationFieldsTab = {
  fields: [],
  label: t('tabs:navigation:label'),
  name: 'navigation',
} as const satisfies NamedTab

const sidebarFields = [
  {
    admin: {
      position: 'sidebar',
    },
    fields: [
      {
        fields: [
          slugField({
            overrides: {
              slugify: slugifyStoryPage,
              useAsSlug: undefined,
            },
          }),
          urlField(),
        ],
        type: 'row',
      },
      {
        admin: {
          step: 1,
        },
        min: 1,
        name: 'pageNumber',
        required: true,
        type: 'number',
        validate: validateIsInteger,
      } satisfies NumberField,
      publishedAtField(),
      {
        admin: {
          description:
            "Enables manual layout override controls for the website's global Header and/or Footer.",
        },
        label: 'Enable Layout Overrides?',
        name: 'enableLayoutOverrides',
        type: 'checkbox',
      },
      {
        fields: [
          createdByField({
            overrides: {
              admin: {
                position: 'sidebar',
                width: '50%',
              },
            },
          }),
          updatedByField({
            overrides: {
              admin: {
                position: 'sidebar',
                width: '50%',
              },
            },
          }),
        ],
        type: 'row',
      },
    ],
    type: 'group',
  } as const satisfies UnnamedGroupField,
]

export const StoryPages = {
  access: {
    create: draftDocumentAccess,
    delete: globalAdminAccess,
    read: everyoneAccess,
    readVersions: authenticatedAccess,
    update: draftDocumentAccess,
  },
  admin: {
    components: {
      Icon: STORY_PAGES_ICON_COMPONENT_PATH,
    },
    defaultColumns: ['computedTitle', 'title', 'pageNumber', 'parent', 'updatedAt', 'publishedAt'],
    group: false,
    useAsTitle: 'computedTitle',
  },
  authorship: false, // Disabling authorship to manually define fields for sidebar
  fields: [
    titleField(),
    {
      admin: {
        hidden: true,
        readOnly: true,
      },
      hooks: {
        afterRead: [populateComputedTitle],
      },
      name: 'computedTitle',
      type: 'text',
    },
    createFolderField({
      admin: {
        allowCreate: false,
        allowEdit: false,
      },
      label: 'Story',
      relationTo: 'stories',
      required: true,
    }),
    ...sidebarFields,
    {
      tabs: [layoutFieldsTab, navigationFieldsTab],
      type: 'tabs',
    },
  ],
  labels: {
    plural: t('collections:story-pages:labelPlural'),
    singular: t('collections:story-pages:labelSingular'),
  },
  slug: 'story-pages',
  versions: {
    drafts: {
      schedulePublish: true,
      validate: true,
    },
  },
} as const satisfies CollectionConfig<'story-pages'>
