import type { StoryPage } from '#payload.types'
import type { FieldHook } from 'payload'

export const populateComputedTitle: FieldHook<StoryPage, string | null, unknown> = async ({
  data,
  req,
}) => {
  const { parent, pageNumber, title } = data ?? {}

  if (!parent || !title || pageNumber === null || pageNumber === undefined) return null

  const story =
    typeof parent === 'string'
      ? await req.payload.findByID({
          collection: 'stories',
          depth: 0,
          id: parent,
          overrideAccess: true,
          select: {
            title: true,
          },
        })
      : parent

  return `${story.title} pg. ${pageNumber} — ${title}`
}
