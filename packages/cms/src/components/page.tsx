import * as React from 'react'

import { BlocksRenderer } from '@homestuck/cms/blocks'

import { getCachedDocumentBySlug } from '#utils/getDocument'

type PageProps = {
  slug: string
}

export async function Page({ slug }: PageProps) {
  const page = await getCachedDocumentBySlug('pages', slug)

  return page?.layout && page.layout?.length > 0 ? <BlocksRenderer blocks={page.layout} /> : null
}
