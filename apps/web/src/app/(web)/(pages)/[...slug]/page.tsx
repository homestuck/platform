import { Suspense } from 'react'

import { Page as CMSPage } from '@homestuck/cms/components/page'

type PageProps = {
  params: Promise<{
    slug?: string[]
  }>
}

export default async function Page({ params: paramsPromise }: PageProps) {
  const params = await paramsPromise
  const { slug: slugArray = ['home'] } = params
  const encodedSlug = slugArray.join('/')
  const slug = decodeURIComponent(encodedSlug)

  return (
    <Suspense>
      <CMSPage slug={slug} />
    </Suspense>
  )
}

export const instant = false
