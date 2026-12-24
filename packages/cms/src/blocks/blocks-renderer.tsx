import type { BlockData, BlockElement } from './types'

import React from 'react'

import { BLOCK_COMPONENT_MAP } from './constants'

export const BlocksRenderer: React.FC<{
  blocks?: BlockData[]
}> = ({ blocks = [] }) => {
  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0
  if (!hasBlocks) return null
  return (
    <React.Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block
        // @ts-expect-error -- `templateVariable` Block will not have component
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        const Block = BLOCK_COMPONENT_MAP[blockType] as BlockElement<BlockData<typeof blockType>>
        return <Block {...block} key={index} />
      })}
    </React.Fragment>
  )
}
