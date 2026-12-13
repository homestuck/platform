import { BlocksRenderer } from '#blocks'
import { getCachedGlobal } from '#utils/getGlobal'

export async function WebsiteHeader() {
  const { layout } = await getCachedGlobal('website-header', 1)
  return (
    <header
      className={'group/header @container/header flex w-full flex-col items-center justify-center'}>
      {layout ? <BlocksRenderer blocks={layout} /> : null}
    </header>
  )
}
