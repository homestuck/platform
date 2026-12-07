import type { Endpoint } from 'payload'

import { handleGetHealth } from './handlers'

export const endpointConfigs: Endpoint[] = [
  {
    handler: handleGetHealth,
    method: 'get',
    path: '/health',
  },
] as const
