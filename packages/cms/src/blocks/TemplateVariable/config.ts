import type { Block } from 'payload'

import {
  TEMPLATE_VARIABLE_FIELD_PATH_FIELD_COMPONENT_PATH,
  TEMPLATE_VARIABLE_LEXICAL_BLOCK_COMPONENT_PATH,
} from './constants'
import { populateInterpolatedValue } from './hooks/populateInterpolatedValue'

export const TemplateVariable = {
  admin: {
    components: {
      Block: TEMPLATE_VARIABLE_LEXICAL_BLOCK_COMPONENT_PATH,
    },
    images: {
      icon: 'https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/braces.svg',
    },
  },
  fields: [
    {
      admin: {
        components: {
          Field: TEMPLATE_VARIABLE_FIELD_PATH_FIELD_COMPONENT_PATH,
        },
      },
      hasMany: false,
      name: 'fieldPath',
      type: 'text',
    },
    {
      hooks: {
        afterRead: [populateInterpolatedValue],
      },
      name: 'value',
      type: 'text',
      virtual: true,
    },
  ],
  interfaceName: 'TemplateVariableBlock',
  slug: 'templateVariable',
} as const satisfies Block
