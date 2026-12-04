import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { Suspense } from 'react'

import { getPayload } from 'payload'

import { AdminBar } from '@homestuck/cms/components/admin-bar'
import { WebsiteAppearance } from '@homestuck/cms/globals/WebsiteAppearance'
import { WebsiteFooter } from '@homestuck/cms/globals/WebsiteFooter'
import { WebsiteHeader } from '@homestuck/cms/globals/WebsiteHeader'
import { ThemeProvider } from '@homestuck/ui/providers/ThemeProvider'

import configPromise from '#payload.config'

import './globals.css'

const getWebsiteInformation = async () => {
  'use cache'
  const payload = await getPayload({ config: configPromise })
  const websiteInformation = await payload.findGlobal({
    slug: 'website-information',
  })
  return websiteInformation
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getWebsiteInformation()

  return {
    description: meta?.description ?? 'Example website placeholder description.',
    title: meta?.title ?? 'Website',
  }
}

type Props = {
  children: React.ReactNode
}

export default async function RootLayout({ children }: Props) {
  const { isEnabled } = await draftMode()
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute={'class'} disableTransitionOnChange>
          <WebsiteAppearance />
          <Suspense>
            <AdminBar
              adminBarProps={{
                preview: isEnabled,
              }}
            />
          </Suspense>
          <WebsiteHeader />
          <main
            className={
              'bg-background text-foreground @container/main flex grow flex-col items-center justify-start'
            }>
            {children}
          </main>
          <WebsiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}

export const instant = false
