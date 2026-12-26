import type { BlockData } from './types'

import React from 'react'

import { getBlockProps } from 'payload-better-editor/client'

import { BLOCK_COMPONENT_MAP } from './constants'

export const BlocksRenderer: React.FC<{
  blocks?: BlockData[]
}> = ({ blocks = [] }) => {
  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0
  if (!hasBlocks) return null
  return (
    <React.Fragment>
      {blocks.map((block) => {
        const { blockType } = block
        if (blockType in BLOCK_COMPONENT_MAP) {
          const Block = BLOCK_COMPONENT_MAP[blockType]
          if (!Block) return null
          return (
            <div key={block.id} {...getBlockProps(block)}>
              {/*  @ts-expect-error --- Expected type mismatch from block props */}
              <Block {...block} />
            </div>
          )
        }
        return null
      })}
    </React.Fragment>
  )
}
