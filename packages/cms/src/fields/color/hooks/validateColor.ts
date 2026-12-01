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

    const colorFormat =
      colorFormatFieldName in siblingData
        ? // oxlint-disable-next-line typescript/no-unsafe-type-assertion
          (siblingData[colorFormatFieldName] as ColorFormat)
        : undefined

    if (!colorFormat) return t('validation:invalidInput')({ i18n, t: tFromReq })

    return getFormat(value) === colorFormat
      ? true
      : t('validation:colorFormatNoMatch')({ i18n, t: tFromReq })
  }
