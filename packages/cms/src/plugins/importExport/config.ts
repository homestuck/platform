import { importExportPlugin as importExport } from '@payloadcms/plugin-import-export'

export const importExportPlugin = () => importExport({ collections: [{ slug: 'pages' }] })
