'use client'

import { useFooter } from '@homestuck/cms/providers/WebsiteLayoutProvider'

import { BlocksRenderer } from '#blocks'

export function WebsiteFooter() {
  const { footer } = useFooter()
  return (
    <footer
      className={'group/footer @container/footer flex w-full flex-col items-center justify-center'}>
      {footer ? <BlocksRenderer blocks={footer} /> : null}
      {'Footer'}
    </footer>
  )
}
