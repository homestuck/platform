import type { TextField } from 'payload'

import { deepMerge } from 'payload'

import { t } from '#i18n'

// import { COLOR_FIELD_COMPONENT_PATH } from './constants'
import { validateColor } from './hooks/validateColor'

export type ColorField = (args?: Args) => TextField

type Args = {
  overrides?: Partial<TextField>
}

export const colorField: ColorField = ({ overrides = {} } = {}) =>
  deepMerge<TextField>(
    {
      admin: {
        components: {
          // Field: COLOR_FIELD_COMPONENT_PATH,
        },
      },
      defaultValue: '',
      label: t('fields:color:label'),
      name: 'color',
      type: 'text',
      validate: validateColor({
        required: overrides?.required,
      }),
    },
    overrides,
  )
