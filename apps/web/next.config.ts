import type { NextConfig } from 'next'
// import path from 'node:path'

import { withPayload } from '@payloadcms/next/withPayload'

import { env as nextEnv } from '@homestuck/env/next'

import { redirects } from './redirects'

const nextConfig: NextConfig = {
  agentRules: false,
  cacheComponents: true,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    qualities: [100],
    remotePatterns: [nextEnv.NEXT_PUBLIC_APP_URL].map((item) => {
      const url = new URL(item)
      const { hostname, protocol: protocolFromUrl } = url
      const protocol =
        protocolFromUrl === 'http:' ? 'http' : protocolFromUrl === 'https:' ? 'https' : undefined

      return {
        hostname,
        protocol,
      }
    }),
  },
  partialPrefetching: true,
  reactCompiler: true,
  reactStrictMode: true,
  redirects,
  turbopack: {
    rules: {
      '*.css': {
        as: '*.css',
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },
  typedRoutes: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  webpack: (webpackConfig) => {
    // oxlint-disable-next-line @typescript-eslint/no-unsafe-member-access
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    // oxlint-disable-next-line @typescript-eslint/no-unsafe-return
    return webpackConfig
  },
}

export default withPayload(nextConfig, {
  devBundleServerPackages: false,
})
