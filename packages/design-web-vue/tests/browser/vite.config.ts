import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite'
import { tsxResolveTypes } from 'vite-plugin-tsx-resolve-types'

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  root: resolvePath('.'),
  plugins: [vue(), tsxResolveTypes({ defaultPropsToUndefined: ['Boolean'] }), vueJsx()],
  resolve: {
    alias: {
      '@w-sue/design-web-vue': resolvePath('./review-components.ts'),
      '@w-sue/cssinjs/cssinjs-utils': resolvePath('../../../cssinjs/src/cssinjs-utils/index.ts'),
      '@w-sue/cssinjs': resolvePath('../../../cssinjs/src/index.ts'),
    },
    dedupe: ['vue'],
  },
  server: { host: '127.0.0.1' },
})
