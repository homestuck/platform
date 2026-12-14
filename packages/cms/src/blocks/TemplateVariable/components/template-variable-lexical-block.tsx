'use client'
import type { LexicalInlineBlockClientProps } from '@payloadcms/richtext-lexical'

import { InlineBlockEditButton, InlineBlockRemoveButton } from '@payloadcms/richtext-lexical/client'
import { useFormFields } from '@payloadcms/ui'

export const TemplateVariableLexicalBlock: React.FC<LexicalInlineBlockClientProps> = () => {
  const fieldPath = useFormFields(([fields]) => fields.fieldPath)

  const label = typeof fieldPath?.value === 'string' ? `{{ ${fieldPath.value} }}` : '{{ }}'

  return (
    <div
      style={{
        background: 'var(--color-bg-secondary)',
        borderColor: 'var(--color-border)',
        borderRadius: 'var(--radius-full)',
        borderStyle: 'solid',
        borderWidth: '1px',
        color: 'var(--color-text-component)',
        fontWeight: 'bold',
        padding: '2px 4px',
      }}>
      <div
        style={{
          alignItems: 'center',
          display: 'inline-flex',
          fill: 'white',
          flexDirection: 'row',
          flexGrow: 0,
          flexShrink: 1,
          fontSize: '12',
        }}>
        <span style={{ fontFamily: 'Courier New' }}>{label}</span>
        <InlineBlockEditButton />
        <InlineBlockRemoveButton />
      </div>
    </div>
  )
}
