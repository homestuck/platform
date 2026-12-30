import type { PayloadRequest } from 'payload'

export const populateDefaultValueFromTemplate =
  (section: 'header' | 'content' | 'footer') =>
  async ({ req }: { req: PayloadRequest }) => {
    const { storyPage } = await req.payload.findGlobal({
      depth: 0,
      overrideAccess: true,
      select: {
        storyPage: {
          layout: {
            [section]: true,
          },
        },
      },
      slug: 'website-templates',
    })

    return storyPage?.layout?.[section] ?? null
  }
