import type { UploadTransformer } from 'payload'

export const faviconTransformer: UploadTransformer = {
  canTransform: () => {
    // if (
    //   purpose === 'persisted-default' &&
    //   'assetType' in doc &&
    //   doc?.assetType &&
    //   ((Array.isArray(doc.assetType) &&
    //     doc.assetType.length > 0 &&
    //     doc.assetType.includes('favicon')) ||
    //     (typeof doc.assetType === 'string' && doc.assetType === 'favicon'))
    // ) {
    //   return { canTransform: true }
    // }
    return false
  },

  mimeTypes: ['image/*'],
  slug: 'favicon',
}
