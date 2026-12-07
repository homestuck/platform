import type { GlobalConfig } from 'payload'

import { WebsiteAppearance } from './WebsiteAppearance/config'
import { WebsiteFooter } from './WebsiteFooter/config'
import { WebsiteHeader } from './WebsiteHeader/config'
import { WebsiteMetadata } from './WebsiteMetadata/config'

export const globalConfigs = [
  WebsiteMetadata,
  WebsiteAppearance,
  WebsiteHeader,
  WebsiteFooter,
] as const satisfies GlobalConfig[]
