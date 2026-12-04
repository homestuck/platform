import type { GlobalConfig } from 'payload'

import { WebsiteAppearance } from './WebsiteAppearance/config'
import { WebsiteFooter } from './WebsiteFooter/config'
import { WebsiteHeader } from './WebsiteHeader/config'
import { WebsiteInformation } from './WebsiteInformation/config'

export const globalConfigs = [
  WebsiteInformation,
  WebsiteAppearance,
  WebsiteHeader,
  WebsiteFooter,
] as const satisfies GlobalConfig[]
