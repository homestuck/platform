import type { PayloadHandler } from 'payload'

export const handleGetHealth: PayloadHandler = async (req) => {
  try {
    await req.payload.count({
      collection: 'users',
      overrideAccess: true,
    })

    return Response.json({ status: 'ok' }, { status: 200 })
  } catch {
    return Response.json({ message: 'Database unreachable', status: 'error' }, { status: 503 })
  }
}
