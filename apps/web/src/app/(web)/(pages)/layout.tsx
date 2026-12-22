import { draftMode } from 'next/headers'
import { Suspense } from 'react'

import { AdminBar } from '@homestuck/cms/components/admin-bar'
import { WebsiteFooter } from '@homestuck/cms/globals/WebsiteFooter/components/website-footer'
import { WebsiteHeader } from '@homestuck/cms/globals/WebsiteHeader/components/website-header'
import { ThemeToggle } from '@homestuck/ui/theme-toggle'

type Props = {
  children: React.ReactNode
}

export default async function Layout({ children }: Props) {
  const { isEnabled } = await draftMode()

  return (
    <Suspense>
      <AdminBar
        adminBarProps={{
          preview: isEnabled,
        }}
      />
      <WebsiteHeader />
      <main
        className={
          'bg-background text-foreground @container/main flex grow flex-col items-center justify-start'
        }>
        {children}
      </main>
      <ThemeToggle />
      <WebsiteFooter />
    </Suspense>
  )
}
