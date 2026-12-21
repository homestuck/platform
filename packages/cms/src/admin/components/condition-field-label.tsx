'use client'

import type { CollapsibleFieldLabelClientProps } from 'payload'

import React from 'react'

import {
  FieldLabel,
  // useField,
  // useFormFields
} from '@payloadcms/ui'

type ConditionFieldLabelProps = CollapsibleFieldLabelClientProps & {
  conditionFieldName?: string | null
  operatorFieldName?: string | null
  relationshipTargetFieldName?: string | null
  sourceFieldName?: string | null
  textTargetFieldName?: string | null
  typeFieldName?: string | null
}

// const TYPE_LABEL_MAP = new Map([
//   ['cookie', 'HTTP Cookie'],
//   ['localStorage', 'Web Storage > localStorage'],
//   ['theme', 'Theme'],
// ])

// const OPERATOR_SYMBOL_MAP = new Map([
//   ['equals', '==='],
//   ['not_equals', '!=='],
//   ['exists', 'IS NOT NULL'],
//   ['not_exists', 'IS NULL'],
// ])

export const ConditionFieldLabel = ({
  // conditionFieldName = 'condition',
  // operatorFieldName = 'operator',
  // relationshipTargetFieldName = 'relationshipTarget',
  // sourceFieldName = 'source',
  // textTargetFieldName = 'textTarget',
  // typeFieldName = 'type',
  field,
  path,
}: ConditionFieldLabelProps) => {
  // const basePath = (path?.split('.') ?? []).length > 1 ? path?.replace(/\.[^.]+$/, '') : ''
  // const conditionPath = [basePath, conditionFieldName].filter(Boolean).join('.')

  // const { conditionType = '', operator, relationshipTarget, source, textTarget } = useFormFields(
  //   ([fields, _dispatch]) => ({
  //     conditionType: fields[[conditionPath, typeFieldName].join('.')]?.value,
  //     operator: fields[[conditionPath, operatorFieldName].join('.')],
  //     relationshipTarget: fields[[conditionPath, relationshipTargetFieldName].join('.')],
  //     source: fields[[conditionPath, sourceFieldName].join('.')],
  //     textTarget: fields[[conditionPath, textTargetFieldName].join('.')],
  //   }),
  // )

  // if (!conditionType?.value || !operator?.value)
  //   return <FieldLabel label={'Condition'} path={path} required={field?.required} />

  // const relationshipTargetLabel =
  //   isObject(relationshipTarget?.value) && 'label' in relationshipTarget.value
  //     ? // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  //       (relationshipTarget.value.label as string)
  //     : null

  // if (conditionType.value === 'theme' && !relationshipTargetLabel)
  //   return <FieldLabel label={'Condition'} path={path} required={field?.required} />

  // const typeLabel =
  //   typeof conditionType?.value === 'string' ? (TYPE_LABEL_MAP.get(conditionType?.value) ?? '') : ''

  // const operatorSymbol =
  //   typeof operator?.value === 'string' ? (OPERATOR_SYMBOL_MAP.get(operator.value) ?? '') : ''

  // const label = `${typeLabel}: ${conditionType.value === 'theme' && relationshipTargetLabel ? relationshipTargetLabel : ''}`
  // const newLabel = [
  //   '[Condition]:',
  //   typeof conditionType?.value === 'string'
  //     ? (TYPE_LABEL_MAP.get(conditionType?.value) ?? '')
  //     : '',
  // ]
  //   .filter(Boolean)
  //   .join(' ')

  return <FieldLabel label={'Condition'} path={path} required={field?.required} />
}
