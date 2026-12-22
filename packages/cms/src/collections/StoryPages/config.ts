import type { StoryPage } from '#payload.types'
import type { CollectionConfig, NamedTab, NumberField, UnnamedGroupField } from 'payload'

import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { createFolderField } from 'payload'

import { authenticatedAccess } from '#access/authenticated'
import { draftDocumentAccess } from '#access/draftDocument'
import { everyoneAccess } from '#access/everyone'
import { globalAdminAccess } from '#access/globalAdmin'
import { createdByField } from '#fields/createdBy'
import { footerOverridesField } from '#fields/footerOverrides'
import { headerOverridesField } from '#fields/headerOverrides'
import { publishedAtField } from '#fields/publishedAt'
import { richTextField } from '#fields/richText'
import { slugField } from '#fields/slug'
import { titleField } from '#fields/title'
import { updatedByField } from '#fields/updatedBy'
import { urlField } from '#fields/url'
import { validateIsInteger } from '#hooks/validateIsInteger'
import { t } from '#i18n'

import {
  STORY_PAGES_ICON_COMPONENT_PATH,
  STORY_PAGES_LAYOUT_BEFORE_INPUT_COMPONENT_PATH,
  STORY_PAGES_LAYOUT_VIEWS_PATH,
} from './constants'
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
    richTextField({
      overrides: {
        admin: {
          components: {
            beforeInput: [STORY_PAGES_LAYOUT_BEFORE_INPUT_COMPONENT_PATH],
          },
        },
        editor: lexicalEditor({
          admin: {
            hideAddBlockButton: true,
            hideDraggableBlockElement: true,
            hideGutter: true,
            hideInsertParagraphAtEnd: true,
          },
          features: () => [
            BlocksFeature({
              blocks: ['storyPageBlock'],
              inlineBlocks: [],
            }),
          ],
          views: STORY_PAGES_LAYOUT_VIEWS_PATH,
        }),
        name: 'content',
      },
    }),
    footerOverridesField({
      overrides: {
        admin: {
          condition: (data: Partial<StoryPage>) => Boolean(data?.enableLayoutOverrides),
        },
      },
    }),
  ],
  label: t('tabs:layout:label'),
  name: 'layout',
} as const satisfies NamedTab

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
    defaultColumns: ['computedTitle', 'pageNumber', 'updatedAt', 'publishedAt'],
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
      relationTo: 'stories',
      required: true,
    }),
    ...sidebarFields,
    {
      tabs: [layoutFieldsTab, navigationFieldsTab],
      type: 'tabs',
    },
  ],
  hierarchy: {
    admin: {
      injectSidebarTab: false,
    },
    allowHasMany: false,
    parentFieldName: 'parentStory',
    // @ts-expect-error --- PayloadCMS bug
    relationTo: ['stories'],
  },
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
