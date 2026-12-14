import type { Payload } from 'payload'

import { getPayload } from 'payload'
import { describe, it, beforeAll, expect } from 'vite-plus/test'

import config from '#payload.config'

let payload: Payload

describe('API', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('fetches users', async () => {
    const users = await payload.find({
      collection: 'users',
      depth: 0,
      overrideAccess: true,
      select: {},
    })
    expect(users).toBeDefined()
  })
})
