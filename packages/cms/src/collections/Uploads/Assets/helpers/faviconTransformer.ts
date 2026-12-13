import type { GenerateImageName, UploadTransformer } from 'payload'

import { registerUploadVariants } from 'payload'

const generateFaviconName: GenerateImageName = ({ originalName, sizeName, extension }) =>
  `${originalName}_${sizeName}.${extension}`

export const faviconTransformer = (): UploadTransformer => ({
  canTransform: (args) => {
    const { doc, purpose } = args
    if (
      purpose === 'persisted-default' &&
      'assetType' in doc &&
      doc?.assetType &&
      Array.isArray(doc.assetType) &&
      doc.assetType.length > 0 &&
      doc.assetType.includes('favicon')
    ) {
      return { canTransform: true, handledTransformKeys: ['favicon'] }
    }
    return false
  },
  init: (config) =>
    registerUploadVariants({
      collections: {
        assets: {
          variants: [
            {
              generateImageName: generateFaviconName,
              height: 16,
              name: '16x16',
              position: 'centre',
              width: 16,
            },
            {
              generateImageName: generateFaviconName,
              height: 32,
              name: '32x32',
              position: 'centre',
              width: 32,
            },
            {
              generateImageName: generateFaviconName,
              height: 48,
              name: '48x48',
              position: 'centre',
              width: 48,
            },
            {
              generateImageName: generateFaviconName,
              height: 180,
              name: 'apple-touch-icon-180x180',
              position: 'centre',
              width: 180,
            },
            {
              generateImageName: generateFaviconName,
              height: 192,
              name: 'android-chrome-192x192',
              position: 'centre',
              width: 192,
            },
            {
              generateImageName: generateFaviconName,
              height: 512,
              name: 'android-chrome-512x512',
              position: 'centre',
              width: 512,
            },
          ],
        },
      },
      config,
      transformerSlug: 'favicon',
    }),

  mimeTypes: ['image/*'],
  slug: 'favicon',
})
