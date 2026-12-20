import type { GroupField, Condition, OptionObject } from 'payload'

import { deepMerge } from 'payload'

import { t } from '#i18n'

import { CONDITION_OPERATOR_OPTIONS, CONDITION_TYPE_OPTIONS } from './constants'

type ConditionSiblingData = {
  type: (typeof CONDITION_TYPE_OPTIONS)[number]['value']
}

export type ConditionField = (args?: Args) => GroupField

type Args = {
  overrides?: Partial<GroupField>
}

export const conditionField: ConditionField = ({ overrides = {} } = {}) =>
  deepMerge<GroupField>(
    {
      fields: [
        {
          fields: [
            {
              admin: {
                description: t('fields:condition.type:description'),
              },
              label: t('fields:condition.type:label'),
              name: 'type',
              options: CONDITION_TYPE_OPTIONS,
              required: true,
              type: 'select',
            },
            {
              admin: {
                condition: (_data, siblingData) => siblingData.type === 'localStorage',
              },
              name: 'localStorageKey',
              type: 'text',
            },
            {
              admin: {
                condition: (_data, siblingData) => siblingData.type === 'cookie',
              },
              name: 'cookieName',
              type: 'text',
            },
            {
              filterOptions: ({ options, siblingData }) =>
                (options as OptionObject[]).filter(
                  ({ value }) =>
                    !(
                      siblingData.type === 'theme' &&
                      (value === 'exists' || value === 'not_exists')
                    ),
                ),
              name: 'operator',
              options: CONDITION_OPERATOR_OPTIONS,
              type: 'select',
            },
            {
              admin: {
                condition: ((_data, siblingData) => siblingData.type === 'theme') as Condition<
                  // oxlint-disable-next-line typescript/no-explicit-any
                  any,
                  ConditionSiblingData
                >,
              },
              hasMany: false,
              name: 'theme',
              relationTo: 'themes',
              type: 'relationship',
            },
          ],
          type: 'row',
        },
      ],
      name: 'condition',
      type: 'group',
    },
    overrides,
  )
