import path from 'node:path'

import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite-plus'
import { playwright } from 'vite-plus/test/browser-playwright'

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, import.meta.dirname, ''))
  return {
    plugins: [react()],
    resolve: {
      tsconfigPaths: true,
    },
    test: {
      alias: {
        'next/cache': path.resolve(import.meta.dirname, './tests/mocks/next-cache.ts'),
        'next/navigation': path.resolve(import.meta.dirname, './tests/mocks/next-navigation.ts'),
      },
      browser: {
        provider: playwright(),
      },
      environment: 'jsdom',
      exclude: ['node_modules', '.next', 'e2e'],
      include: ['tests/int/**/*.int.test.ts'],
      setupFiles: ['./vitest.setup.ts'],
    },
  }
})
