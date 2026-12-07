import { env as nextEnv } from '@homestuck/env/next'

const baseUrl = nextEnv.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

export default function robots() {
  return {
    host: baseUrl,
    rules: [
      {
        userAgent: '*',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
