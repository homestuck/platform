import type { TypesetToken, TypesetValues } from './types'
import type { GroupField } from 'payload'

import { deepMerge } from 'payload'

export type TypesetField = (args?: Args) => GroupField

type Args = {
  defaultValues?: Partial<TypesetValues>
  overrides?: Partial<GroupField>
  required?: boolean | Partial<Record<TypesetToken, boolean>>
}

export const typesetField: TypesetField = ({
  defaultValues = {},
  overrides = {},
  required = false,
} = {}) => {
  const requiredFields = typeof required === 'boolean' ? {} : { ...required }
  const requiredFallback = typeof required === 'boolean' ? required : false
  return deepMerge<GroupField>(
    {
      admin: {
        hideGutter: true,
      },
      fields: [
        {
          defaultValue: defaultValues?.fontHeading,
          hasMany: true,
          name: 'fontHeading',
          required: requiredFields?.fontHeading ?? requiredFallback,
          type: 'text',
        },
        {
          defaultValue: defaultValues?.fontBody,
          hasMany: true,
          name: 'fontBody',
          required: requiredFields?.fontBody ?? requiredFallback,
          type: 'text',
        },
        {
          defaultValue: defaultValues?.fontMono,
          hasMany: true,
          name: 'fontMono',
          required: requiredFields?.fontMono ?? requiredFallback,
          type: 'text',
        },
        {
          defaultValue: defaultValues?.size,
          name: 'size',
          required: requiredFields?.size ?? requiredFallback,
          type: 'text',
        },
        {
          admin: {
            step: 0.25,
          },
          defaultValue: defaultValues?.leading,
          min: 0,
          name: 'leading',
          required: requiredFields?.leading ?? requiredFallback,
          type: 'number',
        },
        {
          defaultValue: defaultValues?.flow,
          name: 'flow',
          required: requiredFields?.flow ?? requiredFallback,
          type: 'text',
        },
      ],
      name: 'typeset',
      type: 'group',
    },
    overrides,
  )
}
