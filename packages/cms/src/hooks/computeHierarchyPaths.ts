import type { CollectionBeforeOperationHook } from 'payload'

export const computeHierarchyPaths: CollectionBeforeOperationHook = ({ args, context }) => {
  context.computeHierarchyPaths = true

  return args
}
