import type { Option, SelectField, TextField, UnnamedGroupField } from 'payload'

import { deepMerge } from 'payload'

import { globalAdminAccess } from '#access/globalAdmin'
import { t } from '#i18n'

import { COLOR_FORMATS } from './constants'
import { validateColor } from './hooks/validateColor'

export type ColorField = (args?: Args) => UnnamedGroupField

type Args = {
  overrides?: Partial<TextField>
  formatOverrides?: Partial<SelectField>
}

/**
 * @todo Update color field to include custom color picker component
 */
export const colorField: ColorField = ({ overrides = {}, formatOverrides = {} } = {}) => ({
  fields: [
    deepMerge<TextField>(
      {
        label: t('fields:color:label'),
        name: 'color',
        type: 'text',
        validate: validateColor({
          colorFormatFieldName: formatOverrides?.name ?? `${overrides?.name ?? 'color'}Format`,
          required: overrides?.required,
        }),
      },
      overrides,
    ),
    deepMerge<SelectField>(
      {
        access: {
          read: globalAdminAccess,
        },
        defaultValue: COLOR_FORMATS.Hexadecimal,
        name: `${overrides?.name ?? 'color'}Format`,
        options: Object.entries(COLOR_FORMATS).map(
          ([label, value]) => ({ label, value }) satisfies Option,
        ),
        required: true,
        type: 'select',
      },
      formatOverrides,
    ),
  ],
  type: 'group',
})
