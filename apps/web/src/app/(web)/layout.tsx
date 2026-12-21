import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { Suspense } from 'react'

import { getPayload } from 'payload'

import { AdminBar } from '@homestuck/cms/components/admin-bar'
import { WebsiteAppearance } from '@homestuck/cms/globals/WebsiteAppearance/components/website-appearance'
import { WebsiteFooter } from '@homestuck/cms/globals/WebsiteFooter/components/website-footer'
import { WebsiteHeader } from '@homestuck/cms/globals/WebsiteHeader/components/website-header'
import { WebsiteLayoutProvider } from '@homestuck/cms/providers/WebsiteLayoutProvider'
import { getCachedGlobal } from '@homestuck/cms/utils/getGlobal'

import './globals.css'
import { ThemeProvider } from '@homestuck/ui/providers/ThemeProvider'

import configPromise from '#payload.config'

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
  const { isEnabled } = await draftMode()

  const [{ layout: header }, { layout: footer }] = await Promise.all([
    getCachedGlobal('website-header', 1),
    getCachedGlobal('website-footer', 1),
  ])

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <WebsiteLayoutProvider initialHeader={header} initialFooter={footer}>
          <ThemeProvider
            themeModeAttribute={'class'}
            themeAttribute={'data-theme-mode'}
            disableTransitionOnChange>
            <WebsiteAppearance />
            {/* <Suspense>
              <AdminBar
                adminBarProps={{
                  preview: isEnabled,
                }}
              />
            </Suspense> */}
            <WebsiteHeader />
            <main
              className={
                'bg-background text-foreground @container/main flex grow flex-col items-center justify-start'
              }>
              {children}
            </main>
            <WebsiteFooter />
          </ThemeProvider>
        </WebsiteLayoutProvider>
      </body>
    </html>
  )
}
