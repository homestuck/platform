import type { GlobalConfig, NamedTab } from 'payload'

import { BlocksFeature, FixedToolbarFeature } from '@payloadcms/richtext-lexical'

import { authenticatedAccess } from '#access/authenticated'
import { everyoneAccess } from '#access/everyone'
import { createdAtField } from '#fields/createdAt'
import { richTextField } from '#fields/richText'
import { updatedAtField } from '#fields/updatedAt'
import { revalidateGlobal } from '#hooks/revalidateGlobal'
import { t } from '#i18n'

import { WEBSITE_TEMPLATES_DESCRIPTION_COMPONENT_PATH } from './constants'

const storyTemplateTab: NamedTab = {
  fields: [
    richTextField({
      editorFeaturesOverrides: [
        FixedToolbarFeature({
          applyToFocusedEditor: true,
          disableIfParentHasFixedToolbar: true,
        }),
        BlocksFeature({
          // inlineBlocks: ['templateVariable'],
        }),
      ],
    }),
  ],
  label: t('collections:stories:labelSingular'),
  name: 'storyTemplate',
}

const storyPageTemplateTab: NamedTab = {
  fields: [
    {
      fields: [
        {
          blocks: ['richText'],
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
  ],
  label: t('collections:story-pages:labelSingular'),
  name: 'storyPage',
}

export const WebsiteTemplates = {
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
          translationKey: 'globals:website-templates:description',
        },
        path: WEBSITE_TEMPLATES_DESCRIPTION_COMPONENT_PATH,
      },
    },
    group: 'Website Configuration',
  },
  authorship: false,
  fields: [
    createdAtField(),
    updatedAtField(),
    {
      tabs: [storyTemplateTab, storyPageTemplateTab],
      type: 'tabs',
    },
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
  label: t('globals:website-templates:label'),
  slug: 'website-templates',
  typescript: {
    interface: 'WebsiteTemplates',
  },
} satisfies GlobalConfig
