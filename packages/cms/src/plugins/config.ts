import type { Plugin } from 'payload'

import { betterEditorPlugin } from './betterEditor/config'
import { formBuilderPlugin } from './formBuilder/config'
import { redirectsPlugin } from './redirects/config'
import { searchPlugin } from './search/config'
import { seoPlugin } from './seo/config'

export const pluginConfigs = [
  formBuilderPlugin(),
  redirectsPlugin(),
  searchPlugin(),
  seoPlugin(),
  betterEditorPlugin(),
] as const satisfies Plugin[]
