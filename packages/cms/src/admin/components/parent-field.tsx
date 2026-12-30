'use client'
import type { RelationshipFieldClientProps } from 'payload'

import React, { useEffect } from 'react'

import { RelationshipField, useDocumentInfo, useField } from '@payloadcms/ui'

type ParentFieldProps = RelationshipFieldClientProps & {
  relationTo: string | string[]
}

export const ParentField = ({ relationTo: relationToFromProps, ...props }: ParentFieldProps) => {
  const { path } = props
  const { value, setValue } = useField<string | number>({ path })
  const { id, collectionSlug } = useDocumentInfo()

  const relationTo = Array.isArray(relationToFromProps)
    ? relationToFromProps
    : [relationToFromProps]

  const isCreatedWithinParent = (collectionSlug && relationTo.includes(collectionSlug)) ?? false

  useEffect(() => {
    // Only prefill if empty and we are creating inside a drawer from a 'pages' doc
    if (value || !collectionSlug) return

    // oxlint-disable-next-line react-you-might-not-need-an-effect/no-event-handler
    if (isCreatedWithinParent && id) {
      setValue(id)
      return
    }

    // Fallback: parse /admin/collections/pages/:pageId from the underlying page URL
    // const match = window.location.pathname.match(/\/collections\/pages\/([^/]+)/)
    // const urlPageId = match?.[1]
    // if (urlPageId && urlPageId !== 'create') {
    //   setValue(urlPageId)
    // }
  }, [id, collectionSlug, value, setValue])

  return <RelationshipField {...props} />
}
