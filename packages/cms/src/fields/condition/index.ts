import type {
  CollapsibleField,
  CollectionSlug,
  DataFromCollectionSlug,
  GroupField,
  Condition as PayloadCondition,
  RelationshipField,
  SelectField,
  TextField,
} from 'payload'

import { deepMerge } from 'payload'

import { t } from '#i18n'

import {
  CONDITION_LABEL_COMPONENT_PATH,
  CONDITION_OPERATOR_OPTIONS,
  CONDITION_TYPE_OPTIONS,
} from './constants'

type ConditionData = {
  type: (typeof CONDITION_TYPE_OPTIONS)[number]['value']
  source?: string | null
  operator: (typeof CONDITION_OPERATOR_OPTIONS)[number]['value']
  relationshipTarget?:
    | { relationTo: CollectionSlug; value: DataFromCollectionSlug<CollectionSlug> }
    | (string | DataFromCollectionSlug<CollectionSlug>)
    | null
  textTarget?: string | null
}

type Condition = PayloadCondition<
  // oxlint-disable-next-line typescript/no-explicit-any
  any,
  ConditionData
>

export type ConditionField = (args?: Args) => CollapsibleField

type Args = {
  overrides?: Partial<CollapsibleField>
  conditionOverrides?: Partial<GroupField>
  typeOverrides?: Partial<SelectField>
  sourceOverrides?: Partial<TextField>
  operatorOverrides?: Partial<SelectField>
  relationshipTargetOverrides?: Partial<RelationshipField>
  textTargetOverrides?: Partial<TextField>
}

export const conditionField: ConditionField = ({
  overrides = {},
  conditionOverrides = {},
  typeOverrides = {},
  sourceOverrides = {},
  operatorOverrides = {},
  relationshipTargetOverrides = {},
  textTargetOverrides = {},
} = {}) => {
  const typeField: SelectField = deepMerge<SelectField>(
    {
      admin: {
        description: t('fields:condition.type:description'),
        width: '25%',
      },
      label: t('fields:condition.type:label'),
      name: 'type',
      options: CONDITION_TYPE_OPTIONS,
      required: true,
      type: 'select',
    },
    typeOverrides,
  )

  const sourceField: TextField = deepMerge<TextField>(
    {
      admin: {
        condition: ((_data, { type: conditionType }) =>
          conditionType === 'localStorage' || conditionType === 'cookie') as Condition,
        description: t('fields:condition.source:description'),
        width: '25%',
      },
      label: t('fields:condition.source:label'),
      name: 'source',
      required: true,
      type: 'text',
    },
    sourceOverrides,
  )

  const operatorField: SelectField = deepMerge<SelectField>(
    {
      admin: {
        condition: (_data, { type: conditionType }) =>
          conditionType !== null && conditionType !== undefined,
        description: t('fields:condition.operator:description'),
        width: '25%',
      },
      filterOptions: ({ options, siblingData }) =>
        options.filter(
          (option) =>
            typeof option !== 'string' &&
            !(
              siblingData.type === 'theme' &&
              (option.value === 'exists' || option.value === 'not_exists')
            ),
        ),
      label: t('fields:condition.operator:label'),
      name: 'operator',
      options: CONDITION_OPERATOR_OPTIONS,
      required: true,
      type: 'select',
    },
    operatorOverrides,
  )

  const relationshipTargetField: RelationshipField = deepMerge<RelationshipField>(
    {
      admin: {
        condition: ((_data, { type: conditionType }) => conditionType === 'theme') as Condition,
        description: t('fields:condition.relationshipTarget:description'),
        width: '25%',
      },
      filterOptions: ({ relationTo, siblingData }) => {
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        const { type: conditionType } = siblingData as ConditionData
        if (conditionType === 'theme' && relationTo === 'themes') {
          return true
        }
        return false
      },
      hasMany: false,
      label: t('fields:condition.relationshipTarget:label'),
      name: 'relationshipTarget',
      relationTo: ['themes'],
      required: true,
      type: 'relationship',
    },
    relationshipTargetOverrides,
  )

  const textTargetField: TextField = deepMerge<TextField>(
    {
      admin: {
        condition: ((_data, { type: conditionType, operator }) =>
          (conditionType === 'cookie' || conditionType === 'localStorage') &&
          (operator === 'equals' || operator === 'not_equals')) as Condition,
        description: t('fields:condition.textTarget:description'),
        width: '25%',
      },
      label: t('fields:condition.textTarget:label'),
      name: 'textTarget',
      required: true,
      type: 'text',
    },
    textTargetOverrides,
  )

  const conditionField: GroupField = deepMerge<GroupField>(
    {
      admin: {
        description: t('fields:condition:description'),
      },
      fields: [
        {
          fields: [typeField, sourceField, operatorField, relationshipTargetField, textTargetField],
          type: 'row',
        },
      ],
      label: t('fields:condition:label'),
      name: 'condition',
      type: 'group',
    },
    conditionOverrides,
  )

  return deepMerge<CollapsibleField>(
    {
      admin: {
        components: {
          Label: {
            clientProps: {
              conditionFieldName:
                'name' in conditionOverrides
                  ? (conditionOverrides?.name ?? 'condition')
                  : 'condition',
              operatorFieldName: operatorOverrides?.name ?? 'operator',
              relationshipTargetFieldName:
                relationshipTargetOverrides?.name ?? 'relationshipTarget',
              sourceFieldName: sourceOverrides?.name ?? 'source',
              textTargetFieldName: textTargetOverrides?.name ?? 'textTarget',
              typeFieldName: typeOverrides?.name ?? 'type',
            },
            path: CONDITION_LABEL_COMPONENT_PATH,
          },
        },
      },
      fields: [conditionField],
      type: 'collapsible',
    },
    overrides,
  )
}
