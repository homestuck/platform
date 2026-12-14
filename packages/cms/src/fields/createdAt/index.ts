import type { DateField } from 'payload'

import { deepMerge } from 'payload'

import { authenticatedAccess } from '#access/authenticated'

export type CreatedAtField = (args?: Args) => DateField

type Args = {
  overrides?: Partial<DateField>
}

export const createdAtField: CreatedAtField = ({ overrides = {} } = {}) =>
  deepMerge<DateField>(
    {
      access: {
        read: authenticatedAccess,
      },
      admin: {
        hidden: true,
        readOnly: true,
      },
      hidden: true,
      name: 'createdAt',
      type: 'date',
    },
    overrides,
  )
