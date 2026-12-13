import type { FormFieldSlug } from './types'

import { FormTextBlock as text } from './components/form-text-block'

// oxlint-disable-next-line typescript/no-explicit-any
export const formFields: Partial<Record<FormFieldSlug, React.FC<any>>> = {
  text,
} as const
