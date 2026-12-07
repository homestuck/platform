import { env as nextEnv } from '@homestuck/env/next'

const baseURL = nextEnv.NEXT_PUBLIC_URL ?? 'http://localhost:3000'

export default function robots() {
  return {
    host: baseURL,
    rules: [
      {
        userAgent: '*',
      },
    ],
    sitemap: `${baseURL}/sitemap.xml`,
  }
}
