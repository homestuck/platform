import type { GlobalSlug } from 'payload'

import { notFound } from 'next/navigation'

import { WebsiteFooter } from '@homestuck/cms/globals/WebsiteFooter/components/website-footer'
import { WebsiteHeader } from '@homestuck/cms/globals/WebsiteHeader/components/website-header'

const GLOBAL_SLUGS = new Set<string>(['website-header', 'website-footer'])

const GlobalComponent = ({ slug }: { slug: GlobalSlug }) => {
  switch (slug) {
    case 'website-footer':
      return <WebsiteFooter />
    case 'website-header':
      return <WebsiteHeader />
    default:
      return null
  }
}

type PageProps = {
  searchParams: Promise<{
    global?: string
  }>
}

export default async function Page({ searchParams: searchParamsPromise }: PageProps) {
  const searchParams = await searchParamsPromise
  const { global } = searchParams

  if (!global || !GLOBAL_SLUGS.has(global)) notFound()

  if (GlobalComponent === undefined) notFound()

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return <GlobalComponent slug={global as GlobalSlug} />
}

export const instant = false
