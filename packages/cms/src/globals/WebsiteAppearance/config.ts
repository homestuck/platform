import type { GlobalConfig, UnnamedGroupField, UnnamedTab } from 'payload'

import { authenticatedAccess } from '#access/authenticated'
import { everyoneAccess } from '#access/everyone'
import { cssStylesField } from '#fields/cssStyles'
import { themeField } from '#fields/theme'
import { typesetField } from '#fields/typeset'
import { revalidateGlobal } from '#hooks/revalidateGlobal'
import { t } from '#i18n'

import { WEBSITE_APPEARANCE_PREVIEW_COMPONENT_PATH } from './constants'
import { defaultTheme, defaultTypeset } from './defaults'

const themeTab: UnnamedTab = {
  fields: [
    themeField({
      defaultValues: defaultTheme,
      overrides: { label: false },
      required: true,
    }),
  ],
  label: t('tabs:theme:label'),
}

const typesetTab: UnnamedTab = {
  fields: [
    typesetField({
      defaultValues: defaultTypeset,
      overrides: {
        admin: {
          position: 'sidebar',
        },
        label: false,
      },
      required: true,
    }),
  ],
  label: t('tabs:typeset:label'),
}

const customCssTab: UnnamedTab = {
  fields: [cssStylesField()],
  label: t('tabs:customCss:label'),
}

const sidebarFieldsGroup: UnnamedGroupField = {
  admin: {
    position: 'sidebar',
  },
  fields: [
    {
      tabs: [themeTab, typesetTab, customCssTab],
      type: 'tabs',
    },
  ],
  type: 'group',
} as const

export const WebsiteAppearance = {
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
    sidebarFieldsGroup,
    {
      admin: {
        components: {
          Field: WEBSITE_APPEARANCE_PREVIEW_COMPONENT_PATH,
        },
      },
      name: 'websiteAppearancePreview',
      type: 'ui',
    },
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
  label: t('globals:website-appearance:label'),
  slug: 'website-appearance',
  typescript: {
    interface: 'WebsiteAppearance',
  },
} satisfies GlobalConfig
