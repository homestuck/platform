import type { BlocksField, GroupField, SelectField } from 'payload'

import { deepMerge } from 'payload'

// import { t } from '#i18n'

export type HeaderOverridesField = (args?: Args) => GroupField

type Args = {
  afterHeaderOverrides?: Partial<BlocksField>
  beforeHeaderOverrides?: Partial<BlocksField>
  layoutOverrides?: Partial<BlocksField>
  modeOverrides?: Partial<SelectField>
  overrides?: Partial<GroupField>
}

export const headerOverridesField: HeaderOverridesField = ({
  afterHeaderOverrides = {},
  beforeHeaderOverrides = {},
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
          label: 'Inherit — Resolve the Website Header without any modifications.',
          value: 'inherit',
        },
        {
          label: 'Replace — Define new contents for the Website Header.',
          value: 'replace',
        },
        {
          label: 'Hide — Do not display the Website Header.',
          value: 'hide',
        },
        {
          label: 'Affix — Prepend and/or append new contents to the Website Header.',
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

  const afterHeaderField = deepMerge<BlocksField>(
    {
      admin: {
        condition: (_data, siblingData) => siblingData?.mode === 'affix',
      },
      blocks: ['richText'],
      name: 'afterHeader',
      type: 'blocks',
    },
    afterHeaderOverrides,
  )

  const beforeHeaderField = deepMerge<BlocksField>(
    {
      admin: {
        condition: (_data, siblingData) => siblingData?.mode === 'affix',
      },
      blocks: ['richText'],
      name: 'beforeHeader',
      type: 'blocks',
    },
    beforeHeaderOverrides,
  )

  return deepMerge<GroupField>(
    {
      fields: [modeField, layoutField, beforeHeaderField, afterHeaderField],
      name: 'headerOverrides',
      type: 'group',
    },
    overrides,
  )
}
