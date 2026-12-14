import type { GlobalConfig } from 'payload'

import { WebsiteAppearance } from './WebsiteAppearance/config'
import { WebsiteFooter } from './WebsiteFooter/config'
import { WebsiteHeader } from './WebsiteHeader/config'
import { WebsiteMetadata } from './WebsiteMetadata/config'
import { WebsiteTemplates } from './WebsiteTemplates/config'

export const globalConfigs = [
  WebsiteMetadata,
  WebsiteAppearance,
  WebsiteHeader,
  WebsiteFooter,
  WebsiteTemplates,
] as const satisfies GlobalConfig[]
