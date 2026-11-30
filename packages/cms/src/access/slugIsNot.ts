import type { Access, TypeWithID, Where } from 'payload'

import { isGlobalAdmin } from './globalAdmin'

export type SlugIsNotAccess = Access<TypeWithID>

const slugNotInQuery = (...slugs: string[]) =>
  ({
    slug: {
      not_in: slugs,
    },
  }) as Where

export const slugIsNotAccess = (
  /**
   * A comma-delimited list of slugs to be restricted by this access.
   */
  ...slugs: string[]
) => (({ req: { user } }) => isGlobalAdmin(user) || slugNotInQuery(...slugs)) as SlugIsNotAccess
