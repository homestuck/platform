import type { StoryPage } from '#payload.types'
import type { Slugify } from 'payload/shared'

import { slugify } from 'payload/shared'

export const slugifyStoryPage: Slugify<StoryPage> = async ({
  data: { parent: parentFromProps, pageNumber },
  req,
}) => {
  const parentStory =
    typeof parentFromProps === 'string'
      ? await req.payload.findByID({
          collection: 'stories',
          depth: 0,
          id: parentFromProps,
          overrideAccess: true,
          select: {
            slug: true,
          },
        })
      : parentFromProps

  const parentSlug = parentStory?.slug ?? ''

  return slugify(`${parentSlug}-${String(pageNumber)}`)
}
