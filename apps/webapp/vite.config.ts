import { fileURLToPath } from 'node:url'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import { bylineClientHookBoundary, bylineNitroFeatures } from '@byline/host-tanstack-start/vite'
import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'
// import { redact } from '@tanstack/redact/vite'

import { layerOrder } from './vite/layer-order.ts'
import { staticImage } from './vite/static-image.ts'

const browserAsyncHooksShim = fileURLToPath(
  new URL('./byline/async-hooks.browser.ts', import.meta.url)
)
const browserAsyncHooksAlias = (): Plugin => ({
  name: 'byline:browser-async-hooks-alias',
  enforce: 'pre',
  resolveId(source) {
    return source === 'node:async_hooks' && this.environment?.name === 'client'
      ? browserAsyncHooksShim
      : null
  },
})
const nativeExternals = [
  'sharp',
  'reflect-metadata',
  '@byline/storage-local',
  '@byline/storage-s3',
  '@byline/db-postgres',
  'argon2',
  'bcrypt',
  'pino',
  'pg',
]
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value
  return {
    server: { port: 3000 },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '~': fileURLToPath(new URL('./byline', import.meta.url)),
      },
    },
    css: { postcss: { plugins: [layerOrder()] } },
    build: {
      assetsDir: '_build',
      // Dependencies such as @base-ui/react ship 'use client'; it means nothing here.
      rolldownOptions: { checks: { moduleLevelDirective: false } },
    },
    environments: {
      client: {
        optimizeDeps: {
          // Keep the provider and optimized editor consumers on one i18n context.
          include: [
            '@byline/ui/react',
            '@byline/i18n/react',
            '@byline/ai/assistant',
            '@byline/ai/i18n',
            'use-sync-external-store/shim',
            'use-sync-external-store/shim/with-selector',
          ],
          rolldownOptions: {
            plugins: [
              {
                name: 'alias-node-async-hooks',
                resolveId(source) {
                  return source === 'node:async_hooks' ? browserAsyncHooksShim : null
                },
              },
            ],
          },
        },
      },
      ssr: { resolve: { noExternal: [/^@byline\//] } },
    },
    ssr: {
      external: ['react', 'react-dom', ...nativeExternals],
      noExternal: [/^@byline\//],
    },
    optimizeDeps: { exclude: nativeExternals },
    plugins: [
      staticImage({
        cacheDir: fileURLToPath(new URL('./node_modules/.cache/static-image', import.meta.url)),
      }),
      browserAsyncHooksAlias(),
      bylineClientHookBoundary(),
      nitro({
        preset: 'node',
        // Nitro release candidates replace the global Response with srvx's
        // FastResponse, which loses the status of a Response thrown from a
        // server function (h3js/srvx#343): Byline's sign-in and passkey errors
        // reached the browser as 200. `bylineNitroFeatures()` sets
        // `fastResponse: false`. Remove once Byline drops it
        // (Byline-CMS/bylinecms.dev#112).
        features: bylineNitroFeatures(),
        noExternals: ['@byline/ui', '@byline/admin', '@byline/host-tanstack-start'],
        rolldownConfig: {
          external: [/^react(-dom)?(\/.*)?$/, ...nativeExternals],
          checks: { moduleLevelDirective: false },
        },
      }),
      tailwindcss(),
      tanstackStart(),
      viteReact(),
      // redact()
    ],
    clearScreen: false,
  }
})
