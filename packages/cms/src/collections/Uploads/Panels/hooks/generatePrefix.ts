import type { CollectionBeforeOperationHook } from 'payload'

const BASE_PREFIX = 'media/images/panels'

export const generatePrefix: CollectionBeforeOperationHook<'panels'> = async ({
  args,
  // oxlint-disable-next-line typescript/no-deprecated -- Hook not using 'read' value for `operation`
  operation,
  req,
}) => {
  // Early exit escape hatches
  if (operation !== 'create' || !args.data || !args.data.parent) return args

  const { slug: storySlug } =
    typeof args.data.parent === 'string'
      ? await req.payload.findByID({
          collection: 'stories',
          depth: 0,
          id: args.data.parent,
          overrideAccess: true,
          select: {
            slug: true,
          },
        })
      : { slug: args.data.parent.slug }

  const newPrefix = [storySlug, BASE_PREFIX].join('/')

  if (args.data.prefix !== newPrefix) args.data.prefix = newPrefix

  return args
}
