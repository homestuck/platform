import type { ColorFormat } from '../types'
import type { Validate } from 'payload'

import { extend, getFormat } from 'colord'
import oklchPlugin from 'colord/plugins/oklch'

import { t } from '#i18n'

extend([oklchPlugin])

export const validateColor: (args: {
  colorFormatFieldName: string
  required?: boolean
}) => Validate<string> =
  ({ colorFormatFieldName, required = false }) =>
  (value, { req: { i18n, t: tFromReq }, siblingData }) => {
    if (!value) return required ? tFromReq('validation:required') : true

    const colorFormat = siblingData[colorFormatFieldName] as ColorFormat

    return getFormat(value) === colorFormat
      ? true
      : t('validation:colorFormatNoMatch')({ i18n, t: tFromReq })
  }
