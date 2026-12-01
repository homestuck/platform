import { RenderBlocks } from '#blocks'
import { getCachedGlobal } from '#utils/getGlobal'

export async function SiteFooter() {
  const { layout } = await getCachedGlobal('site-footer')
  return (
    <footer
      className={'group/footer @container/footer flex w-full flex-col items-center justify-center'}>
      {layout ? <RenderBlocks blocks={layout} /> : null}
      {'Footer'}
    </footer>
  )
}
