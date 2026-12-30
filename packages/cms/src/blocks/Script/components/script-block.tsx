import type { ScriptBlock as ScriptBlockProps } from '#payload.types'

import NextScript from 'next/script'

export const ScriptBlock: React.FC<ScriptBlockProps> = ({ code, id }) => {
  return <NextScript id={`script-block-${id ?? crypto.randomUUID()}`}>{code}</NextScript>
}
