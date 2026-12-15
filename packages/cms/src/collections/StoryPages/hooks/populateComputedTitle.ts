import type { StoryPage } from '#payload.types'
import type { FieldHook } from 'payload'

export const populateComputedTitle: FieldHook<StoryPage, string | null, unknown> = async ({
  data,
  req,
}) => {
  const { parentStory, pageNumber, title } = data ?? {}

  if (!parentStory || !title || pageNumber === null || pageNumber === undefined) return null

  const story =
    typeof parentStory === 'string'
      ? await req.payload.findByID({
          collection: 'stories',
          depth: 0,
          id: parentStory,
          overrideAccess: true,
          select: {
            title: true,
          },
        })
      : parentStory

  return `${story.title} pg. ${pageNumber} — ${title}`
}
