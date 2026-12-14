import { sharpTransformer as baseSharpTransformer } from '@payloadcms/transformer-sharp'

import { FAVICON_SIZES } from '../constants'
import { generateFaviconName } from '../helpers/generateFaviconName'

const variants = FAVICON_SIZES.map((size) =>
  Object.assign(size, { generateImageName: generateFaviconName }),
)

export const sharpTransformer = baseSharpTransformer({
  collections: {
    assets: {
      variants,
    },
  },
})
