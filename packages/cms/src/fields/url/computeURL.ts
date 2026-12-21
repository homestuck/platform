import type { FieldHook } from 'payload'

// oxlint-disable-next-line typescript/no-explicit-any
export const computeURL: FieldHook<any, string | null | undefined> = async ({
  data,
  req,
  collection,
  value,
}) => {
  if (data?._h_slugPath && typeof data._h_slugPath === 'string') {
    return data._h_slugPath === 'home' ? '/' : `/${data._h_slugPath}`
  }

  if (req.context?.skipComputeURL) return value

  // Otherwise, fetch _h_slugPath for the current document
  if (!data?.id || typeof data.id !== 'string' || !collection?.slug) {
    return null
  }

  const docWithPath = await req.payload.findByID({
    collection: collection.slug,
    context: {
      ...req.context,
      computeHierarchyPaths: true,
      skipComputeURL: true,
    },
    depth: 0,
    id: data.id,
    overrideAccess: false,
    req,
    select: undefined,
  })

  const slugPath = '_h_slugPath' in docWithPath ? (docWithPath._h_slugPath ?? value) : value

  if (!slugPath) return value

  return slugPath === 'home' ? '/' : `/${slugPath}`
}
