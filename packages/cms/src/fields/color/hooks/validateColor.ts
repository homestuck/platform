import type { Validate } from 'payload'

export const validateColor: (args: { required?: boolean }) => Validate<string> =
  ({ required = false }) =>
  (value, { req: { t } }) => {
    if (!value) return required ? t('validation:required') : true

    // return t('validation:invalidInput')

    return true
  }
