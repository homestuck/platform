import type { Config } from '#payload.types'
import type { BLOCK_COMPONENT_MAP } from './constants'
import type { BlockSlug } from 'payload'

export type BlockCatalog = {
  [K in BlockSlug]: BlockElement<BlockData<K>>
}

export type BlockConfig<TSlug extends BlockSlug = BlockSlug> = Config['blocks'][TSlug]

export type BlockData<TSlug extends BlockSlug = BlockSlug> = BlockConfig<TSlug>

export type BlockElement<TData extends BlockData = BlockData> = (props: TData) => React.ReactNode

export type BlockComponentMap = typeof BLOCK_COMPONENT_MAP

export type BlockProps<T extends BlockSlug = BlockSlug> = Config['blocks'][T]

export type BlockComponent<T extends BlockSlug = BlockSlug> = BlockComponentMap[T]
