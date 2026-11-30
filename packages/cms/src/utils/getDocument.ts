import type { Config } from '#payload.types'

import { cacheTag } from 'next/cache'

import { getPayload } from 'payload'

import configPromise from '#payload.config'

type SlugInCollectionSlug = keyof {
  [
    K in keyof Config['collections'] as Config['collections'][K] extends Record<'slug', unknown>
      ? K
      : never
  ]: Config['collections'][K]
}

async function getDocumentBySlug(collection: SlugInCollectionSlug, slug: string, depth = 1) {
  const payload = await getPayload({ config: configPromise })

  const {
    docs: [doc],
  } = await payload.find({
    collection,
    depth,
    limit: 1,
    overrideAccess: false,
    populate: undefined,
    select: undefined,
    user: null,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return doc ?? null
}

export const getCachedDocumentBySlug = async (
  collection: SlugInCollectionSlug,
  slug: string,
  depth?: number,
) => {
  'use cache'
  cacheTag(`${collection}.slug:${slug}`)
  return await getDocumentBySlug(collection, slug, depth)
}
