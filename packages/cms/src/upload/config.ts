import type { GlobalUploadConfig } from 'payload'

// import { faviconTransformer } from './transformers/faviconTransformer'
// import { sharpTransformer } from './transformers/sharpTransformer'

export const uploadConfig = {
  // transformers: [faviconTransformer, sharpTransformer],
} as const satisfies GlobalUploadConfig
