import * as path from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import Unocss from 'unocss/vite'
import { defineConfig } from 'vite'
import dayjsPlugin from 'vite-plugin-dayjs'
import inspect from 'vite-plugin-inspect'
import { tsxResolveTypes } from 'vite-plugin-tsx-resolve-types'

import cloudflareAnalytics from './plugins/cloudflare-analytics'
import { mdPlugin } from './plugins/markdown'
import { postcssIsolateStyles } from './plugins/markdown/isolateStyles.ts'

const baseUrl = fileURLToPath(new URL('.', import.meta.url))
const docsBuildTarget = [
  'chrome111',
  'edge111',
  'firefox114',
  'safari16.4',
  'ios16.4',
] as const

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    dayjsPlugin(),
    mdPlugin(),
    tsxResolveTypes({
      defaultPropsToUndefined: ['Boolean'],
    }),
    vueJsx(),
    vue({
      include: [/\.vue$/, /\.md$/],
    }),
    inspect(),
    Unocss(),
    cloudflareAnalytics(),
    // prefetch(),
  ],
  server: {
    port: 3322,
  },
  optimizeDeps: {
    exclude: [
    ],
  },
  resolve: {
    alias: [
      {
        // Static CSS comes from package dist (build:style), not src alias.
        find: /^@sue\/design-web-vue\/dist\/(.*)$/,
        replacement: path.resolve(baseUrl, '../../packages/design-web-vue/dist/$1'),
      },
      {
        find: /^@sue\/design-web-vue$/,
        replacement: path.resolve(baseUrl, '../../packages/design-web-vue/src'),
      },
      {
        find: /^@sue\/design-web-vue\//,
        replacement: `${path.resolve(baseUrl, '../../packages/design-web-vue/src')}/`,
      },
      {
        find: /^@sue\/cssinjs$/,
        replacement: path.resolve(baseUrl, '../../packages/cssinjs/src'),
      },
      {
        find: /^@sue\/cssinjs\//,
        replacement: `${path.resolve(baseUrl, '../../packages/cssinjs/src')}/`,
      },
      {
        find: /^antdv-next/,
        replacement: path.resolve(baseUrl, '../../packages/design-web-vue/src'),
      },
      {
        find: /^@antdv-next\/cssinjs/,
        replacement: path.resolve(baseUrl, '../../packages/cssinjs/src'),
      },
      {
        find: /^@antdv-next\/pro/,
        replacement: path.resolve(baseUrl, './src/pro'),
      },
      {
        find: '@',
        replacement: '/src',
      },
    ],
  },
  css: {
    postcss: {
      plugins: [
        postcssIsolateStyles(),
      ],
    },
  },
  build: {
    // Lock the docs site target to Vite's current baseline so future browser
    // version bumps do not leak unsupported targets like `chrome142` into the build.
    target: [...docsBuildTarget],
    cssTarget: [...docsBuildTarget],
    sourcemap: false,
  },
})
