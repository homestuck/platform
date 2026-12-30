'use client'

import type { TextFieldClientProps } from 'payload'

import React, { useMemo } from 'react'

import { SelectInput, FieldLabel, useField, useDocumentForm } from '@payloadcms/ui'

export const TemplateVariableFieldPathField: React.FC<TextFieldClientProps> = ({ field, path }) => {
  const { value, setValue } = useField<string>({ path })

  // Access all fields in the current document form state
  const { fields } = useDocumentForm()

  // Dynamically build options from document data (e.g., an array or other blocks)
  const options = useMemo(() => {
    const generatedOptions: { label: string; value: string }[] = []

    // Example: Loop through form fields matching a specific array or blocks path
    // e.g., reading `sections.0.title`, `sections.1.title`, etc.
    for (const [fieldPath, _fieldState] of Object.entries(fields)) {
      // const match = /^layout\.\d+\.blockName$/.exec(fieldPath)
      // if (match && typeof fieldState?.value === 'string' && fieldState.value.trim() !== '') {
      //   generatedOptions.push({
      //     label: fieldState.value,
      //     value: fieldState.value, // Or use the block's ID if available
      //   })
      // }
      if (!fieldPath.startsWith('_index')) {
        generatedOptions.push({
          label: `{{ ${fieldPath} }}`,
          value: fieldPath,
        })
      }
    }

    return generatedOptions
  }, [fields])

  return (
    <div className="field-type select">
      <FieldLabel label={field.label ?? field.name} path={path} required={field.required} />
      <SelectInput
        path={path}
        name={path}
        options={options}
        value={value}
        onChange={(selectedOption) => {
          // Handle single select (or array if hasMany: true)
          if (selectedOption && !Array.isArray(selectedOption)) {
            setValue(selectedOption.value)
          } else {
            setValue(null)
          }
        }}
      />
    </div>
  )
}
