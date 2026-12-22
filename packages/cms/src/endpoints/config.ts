import type { Endpoint } from 'payload'

import { handleGetHealth } from './handlers/handleGetHealth'
import { handleGetPreview } from './handlers/handleGetPreview'

export const endpointConfigs: Endpoint[] = [
  {
    handler: handleGetHealth,
    method: 'get',
    path: '/health',
  },
  {
    handler: handleGetPreview,
    method: 'get',
    path: '/preview',
  },
] as const
