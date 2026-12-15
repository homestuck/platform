import { formBuilderPlugin as formBuilder } from '@payloadcms/plugin-form-builder'

export const formBuilderPlugin = () =>
  formBuilder({
    formSubmissionOverrides: {
      admin: {
        group: 'User-Generated Data',
      },
    },
  })
