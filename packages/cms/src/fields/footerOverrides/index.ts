import type { BlocksField, GroupField, SelectField } from 'payload'

import { deepMerge } from 'payload'

// import { t } from '#i18n'

export type FooterOverridesField = (args?: Args) => GroupField

type Args = {
  afterFooterOverrides?: Partial<BlocksField>
  beforeFooterOverrides?: Partial<BlocksField>
  layoutOverrides?: Partial<BlocksField>
  modeOverrides?: Partial<SelectField>
  overrides?: Partial<GroupField>
}

export const footerOverridesField: FooterOverridesField = ({
  afterFooterOverrides = {},
  beforeFooterOverrides = {},
  layoutOverrides = {},
  modeOverrides = {},
  overrides = {},
} = {}) => {
  const modeField = deepMerge<SelectField>(
    {
      defaultValue: 'inherit',
      name: 'mode',
      options: [
        {
          label: 'Inherit — Resolve the Website Footer without any modifications.',
          value: 'inherit',
        },
        {
          label: 'Replace — Define new contents for the Website Footer.',
          value: 'replace',
        },
        {
          label: 'Hide — Do not display the Website Footer.',
          value: 'hide',
        },
        {
          label: 'Affix — Prepend and/or append new contents to the Website Footer.',
          value: 'affix',
        },
      ],
      required: true,
      type: 'select',
    },
    modeOverrides,
  )

  const layoutField = deepMerge<BlocksField>(
    {
      admin: {
        condition: (_data, siblingData) => siblingData?.mode === 'replace',
      },
      blocks: ['navigationMenu', 'richText'],
      minRows: 1,
      name: 'layout',
      required: true,
      type: 'blocks',
    },
    layoutOverrides,
  )

  const afterFooterField = deepMerge<BlocksField>(
    {
      admin: {
        condition: (_data, siblingData) => siblingData?.mode === 'affix',
      },
      blocks: ['richText'],
      name: 'afterFooter',
      type: 'blocks',
    },
    afterFooterOverrides,
  )

  const beforeFooterField = deepMerge<BlocksField>(
    {
      admin: {
        condition: (_data, siblingData) => siblingData?.mode === 'affix',
      },
      blocks: ['richText'],
      name: 'beforeFooter',
      type: 'blocks',
    },
    beforeFooterOverrides,
  )

  return deepMerge<GroupField>(
    {
      fields: [modeField, layoutField, beforeFooterField, afterFooterField],
      name: 'footerOverrides',
      type: 'group',
    },
    overrides,
  )
}
