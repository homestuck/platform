import type { BlockElement } from '#blocks/types'
import type { ScriptBlock as ScriptBlockProps } from '#payload.types'

import NextScript from 'next/script'

export const ScriptBlock: BlockElement<ScriptBlockProps> = ({ code }) => {
  return <NextScript>{code}</NextScript>
}
