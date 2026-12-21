import type { OptionObject } from 'payload'

export const CONDITION_TYPE_OPTIONS = [
  {
    label: 'HTTP Cookie',
    value: 'cookie',
  },
  {
    label: 'Web Storage > localStorage',
    value: 'localStorage',
  },
  {
    label: 'Theme',
    value: 'theme',
  },
] as const satisfies OptionObject[]

export const CONDITION_OPERATOR_OPTIONS = [
  {
    label: 'Exists (not null)',
    value: 'exists',
  },
  { label: 'Does NOT exist', value: 'not_exists' },
  { label: 'Is equal to', value: 'equals' },
  { label: 'Is NOT equal to', value: 'not_equals' },
] as const satisfies OptionObject[]

export const CONDITION_LABEL_COMPONENT_PATH =
  '@homestuck/cms/admin/components/condition-field-label#ConditionFieldLabel' as const
