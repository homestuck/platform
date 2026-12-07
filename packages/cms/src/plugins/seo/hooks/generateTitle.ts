import type { Post, WebsiteMetadata, Story } from '#payload.types'
import type { GenerateTitle } from '@payloadcms/plugin-seo/types'

type DataWithSEO = Story | Post

export const generateTitle: GenerateTitle<DataWithSEO> = async ({ doc, req }) => {
  const docTitle = doc?.title ?? null

  const websiteMetadata: WebsiteMetadata = await req.payload.findGlobal({
    depth: 0,
    overrideAccess: true,
    req,
    select: {
      title: true,
    },
    slug: 'website-metadata',
  })

  const siteTitle = websiteMetadata?.title ?? null

  return [docTitle, siteTitle].filter(Boolean).join(' | ')
}
