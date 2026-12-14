import type { TemplateVariableBlock } from '#payload.types'
import type { FieldHook } from 'payload'

import { isObject } from '@homestuck/utils/isObject'

// oxlint-disable-next-line typescript/no-explicit-any
export const populateInterpolatedValue: FieldHook<any, unknown, TemplateVariableBlock> = ({
  data,
  siblingData,
}) => {
  if (!siblingData.fieldPath) return null

  const path = siblingData.fieldPath.split('.')

  const value = path.reduce<unknown>((acc, curr) => {
    if (!isObject(acc)) return null
    if (!(curr in acc)) return null
    return acc[curr]
  }, data)

  if (!value) return null

  return typeof value === 'string' ? value : null
}
