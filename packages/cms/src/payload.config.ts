import type { User } from '#payload.types'
import type { Config } from 'payload'

import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { buildConfig, deepMerge } from 'payload'

import { env as nodeEnv } from '@homestuck/env/node'
import { env as payloadEnv } from '@homestuck/env/payload'

import { blockConfigs as blocks } from './blocks/config'
import { collectionConfigs as collections } from './collections/config'
import { editorConfig as editor } from './editor/config'
import { endpointConfigs as endpoints } from './endpoints/config'
import { globalConfigs as globals } from './globals/config'
import { localization, i18nConfig as i18n } from './i18n/config'
import { jobsConfig as jobs } from './jobs/config'
import { pluginConfigs as plugins } from './plugins/config'
import { seed } from './scripts/seed'
import { storageConfigs as storage } from './storage/config'
import { uploadConfig as upload } from './upload/config'
import { getServerURL } from './utils/getServerURL'

// oxlint-disable-next-line unicorn/prefer-import-meta-properties
const filename = fileURLToPath(import.meta.url)
// oxlint-disable-next-line unicorn/prefer-import-meta-properties
const dirname = path.dirname(filename)

const IS_DEV = nodeEnv.NODE_ENV === 'development'

const DEV_USER = {
  displayName: 'Admin',
  email: 'admin@admin.com',
  isGlobalAdmin: true,
  password: 'admin',
} as const satisfies Omit<User, 'id' | 'updatedAt' | 'createdAt' | 'collection'>

export const payloadConfig = (overrides: Partial<Config> = {}) =>
  buildConfig(
    deepMerge(
      {
        admin: {
          autoLogin: IS_DEV
            ? {
                email: DEV_USER.email,
                password: DEV_USER.password,
                // Set to false to skip the login screen completely;
                // set to true to prefill credentials and still click "Login"
                prefillOnly: false,
              }
            : false,
          user: 'users',
        },
        auth: {
          passwordHashIterations: 600_000,
        },
        blocks,
        collections,
        cors: [getServerURL()].filter(Boolean),
        db: mongooseAdapter({
          url: payloadEnv.PAYLOAD_PRIVATE_DATABASE_URL,
        }),
        defaultDepth: 1,
        editor,
        endpoints,
        globals,
        i18n,
        jobs,
        llmInstructions: false,
        localization,
        onInit: async (payload) =>
          await seed(payload, {
            env: nodeEnv.NODE_ENV,
            initialUser: DEV_USER,
          }),
        plugins,
        secret: payloadEnv.PAYLOAD_PRIVATE_SECRET,
        serverURL: payloadEnv.PUBLIC_URL,
        storage,
        typescript: {
          outputFile: path.resolve(dirname, 'payload.types.ts'),
        },
        upload,
      } satisfies Config,
      overrides,
    ),
  )

export default payloadConfig()
