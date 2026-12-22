import type { PayloadHandler } from 'payload'

import { draftMode } from 'next/headers'

import { env as payloadEnv } from '@homestuck/env/payload'

export const handleGetPreview: PayloadHandler = async (req) => {
  const { searchParams } = req
  if (searchParams.get('secret') !== payloadEnv.PAYLOAD_PRIVATE_SECRET) {
    return new Response('Unauthorized', { status: 401 })
  }

  const preview = await draftMode()

  preview.enable()

  const isGlobalPreview = searchParams.get('global') ?? null

  const path = isGlobalPreview ? '/preview' : (searchParams.get('path') ?? '/')

  const destination = new URL(path, req.url?.replace(/(^https?:\/\/)0\.0\.0\.0/, '$1localhost'))

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  if (isGlobalPreview) destination.searchParams.set('global', searchParams.get('global') as string)

  return Response.redirect(destination)
}
