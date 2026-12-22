import type { Metadata } from 'next'

import { getPayload } from 'payload'

import { WebsiteAppearance } from '@homestuck/cms/globals/WebsiteAppearance/components/website-appearance'
import { WebsiteLayoutProvider } from '@homestuck/cms/providers/WebsiteLayoutProvider'
import { getCachedGlobal } from '@homestuck/cms/utils/getGlobal'
import { ThemeModeProvider } from '@homestuck/ui/providers/ThemeModeProvider'
import { ThemeProvider } from '@homestuck/ui/providers/ThemeProvider'

import configPromise from '#payload.config'

import './globals.css'

const getWebsiteMetadata = async () => {
  'use cache'
  const payload = await getPayload({
    config: configPromise,
  })
  const websiteMetadata = await payload.findGlobal({
    depth: 0,
    overrideAccess: true,
    select: {
      description: true,
      title: true,
    },
    slug: 'website-metadata',
  })
  return websiteMetadata
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await getWebsiteMetadata()

  return {
    description: description ?? 'Example website placeholder description.',
    title: title ?? 'Website',
  }
}

type Props = {
  children: React.ReactNode
}

export default async function RootLayout({ children }: Props) {
  const [{ layout: header }, { layout: footer }] = await Promise.all([
    getCachedGlobal('website-header', 1),
    getCachedGlobal('website-footer', 1),
  ])

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <WebsiteLayoutProvider initialHeader={header} initialFooter={footer}>
          <ThemeProvider disableTransitionOnChange>
            <ThemeModeProvider disableTransitionOnChange enableSystem={false}>
              <WebsiteAppearance />
              {children}
            </ThemeModeProvider>
          </ThemeProvider>
        </WebsiteLayoutProvider>
      </body>
    </html>
  )
}
