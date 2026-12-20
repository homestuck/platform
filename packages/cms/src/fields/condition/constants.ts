import type { OptionObject } from 'payload'

export const CONDITION_TYPE_OPTIONS: OptionObject[] = [
  {
    label: 'Browser Cookie',
    value: 'cookie',
  },
  {
    label: 'Local Storage',
    value: 'localStorage',
  },
  {
    label: 'Theme',
    value: 'theme',
  },
] as const

export const CONDITION_OPERATOR_OPTIONS: OptionObject[] = [
  { label: 'Exists (not null)', value: 'exists' },
  { label: 'Key does NOT exist', value: 'not_exists' },
  { label: 'Value is equal to', value: 'equals' },
  { label: 'Value is NOT equal to', value: 'not_equals' },
] as const
