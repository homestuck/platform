'use client'

import { useHeader } from '@homestuck/cms/providers/WebsiteLayoutProvider'

import { BlocksRenderer } from '#blocks'

export function WebsiteHeader() {
  const { header } = useHeader()

  return (
    <header
      className={'group/header @container/header flex w-full flex-col items-center justify-center'}>
      {header ? <BlocksRenderer blocks={header} /> : null}
    </header>
  )
}
