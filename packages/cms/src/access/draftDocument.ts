import type { Access, TypeWithID } from 'payload'

import { isAuthenticated } from './authenticated'
import { IS_DRAFT_DOCUMENT_QUERY } from './constants'
import { isGlobalAdmin } from './globalAdmin'

export type DraftDocumentAccess = Access<TypeWithID>

export const draftDocumentAccess: DraftDocumentAccess = ({ req: { user } }) =>
  isAuthenticated(user) && (isGlobalAdmin(user) ?? IS_DRAFT_DOCUMENT_QUERY)
