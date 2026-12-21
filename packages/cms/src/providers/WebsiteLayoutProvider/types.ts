import type { BlockData } from '#blocks/types'

import type React from 'react'

export type WebsiteLayoutContextValue = {
  footer?: BlockData[] | null
  setFooter?: React.Dispatch<React.SetStateAction<BlockData[] | null | undefined>>
  header?: BlockData[] | null
  setHeader?: React.Dispatch<React.SetStateAction<BlockData[] | null | undefined>>
}

export type WebsiteLayoutProps = {
  initialFooter?: BlockData[] | null
  initialHeader?: BlockData[] | null
} & React.PropsWithChildren
