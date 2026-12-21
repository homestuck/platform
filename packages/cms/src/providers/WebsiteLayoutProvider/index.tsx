'use client'

import type { BlockData } from '#blocks/types'
import type { WebsiteLayoutContextValue, WebsiteLayoutProps } from './types'

import React, { createContext, useContext, useState } from 'react'

const initialContext: WebsiteLayoutContextValue = {
  footer: undefined,
  header: undefined,
  setFooter: () => null,
  setHeader: () => null,
}

const WebsiteLayoutContext = createContext(initialContext)

export function useHeader() {
  const context = useContext(WebsiteLayoutContext)
  if (!context) throw new Error('useHeader must be used within a WebsiteLayoutProvider')
  return {
    header: context.header,
    setHeader: context.setHeader,
  }
}

export function useFooter() {
  const context = useContext(WebsiteLayoutContext)
  if (!context) throw new Error('useFooter must be used within a WebsiteLayoutProvider')
  return {
    footer: context.footer,
    setFooter: context.setFooter,
  }
}

export const WebsiteLayoutProvider = ({
  children,
  initialHeader,
  initialFooter,
}: WebsiteLayoutProps) => {
  const [header, setHeader] = useState<BlockData[] | null | undefined>(initialHeader)
  const [footer, setFooter] = useState<BlockData[] | null | undefined>(initialFooter)

  return (
    <WebsiteLayoutContext.Provider value={{ footer, header, setFooter, setHeader }}>
      {children}
    </WebsiteLayoutContext.Provider>
  )
}
