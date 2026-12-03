import type { GlobalConfig } from 'payload'

import { WebsiteFooter } from './WebsiteFooter/config'
import { WebsiteHeader } from './WebsiteHeader/config'
import { WebsiteSettings } from './WebsiteSettings/config'

export const globalConfigs = [
  WebsiteSettings,
  WebsiteHeader,
  WebsiteFooter,
] as const satisfies GlobalConfig[]
