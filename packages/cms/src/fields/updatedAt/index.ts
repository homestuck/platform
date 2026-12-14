import type { DateField } from 'payload'

import { deepMerge } from 'payload'

import { authenticatedAccess } from '#access/authenticated'

export type UpdatedAtField = (args?: Args) => DateField

type Args = {
  overrides?: Partial<DateField>
}

export const updatedAtField: UpdatedAtField = ({ overrides = {} } = {}) =>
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
      name: 'updatedAt',
      type: 'date',
    },
    overrides,
  )
