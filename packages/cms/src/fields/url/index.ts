import type { TextField } from 'payload'

import { deepMerge } from 'payload'

import { t } from '#i18n'

import { computeURL } from './computeURL'

export type URLField = (args?: Args) => TextField

type Args = {
  overrides?: Partial<TextField>
}

export const urlField: URLField = ({ overrides = {} } = {}) =>
  deepMerge<TextField>(
    {
      admin: {
        readOnly: true,
      },
      hooks: {
        afterRead: [computeURL],
      },
      label: t('fields:url:label'),
      name: 'url',
      type: 'text',
      virtual: true,
    },
    overrides,
  )
