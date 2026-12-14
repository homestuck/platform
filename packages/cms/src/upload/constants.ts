import type { UploadVariantRegistration } from 'payload'

export const FAVICON_SIZES: UploadVariantRegistration[] = [
  {
    fit: 'contain',
    height: 16,
    name: '16x16',
    width: 16,
  },
  {
    fit: 'contain',
    height: 32,
    name: '32x32',
    width: 32,
  },
  {
    fit: 'contain',
    height: 48,
    name: '48x48',
    width: 48,
  },
  {
    fit: 'contain',
    height: 180,
    name: 'apple-touch-icon-180x180',
    width: 180,
  },
  {
    fit: 'contain',
    height: 192,
    name: 'android-chrome-192x192',
    width: 192,
  },
  {
    fit: 'contain',
    height: 512,
    name: 'android-chrome-512x512',
    width: 512,
  },
]
