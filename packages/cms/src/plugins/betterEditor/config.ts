import { betterEditor } from 'payload-better-editor'

export const betterEditorPlugin = () =>
  betterEditor({
    collections: ['pages'],
    globals: ['website-header'],
    showSettingsBanner: false,
  })
