import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const requireFromDesignWeb = createRequire(resolvePath('./packages/design-web-vue/package.json'))
const vueJsxModule = requireFromDesignWeb('@vitejs/plugin-vue-jsx') as {
  default?: () => unknown
} & (() => unknown)
const tsxResolveTypesModule = requireFromDesignWeb('vite-plugin-tsx-resolve-types') as {
  tsxResolveTypes?: (options?: { defaultPropsToUndefined?: string[] }) => unknown
  default?: (options?: { defaultPropsToUndefined?: string[] }) => unknown
}
const vueJsx = vueJsxModule.default ?? vueJsxModule
const tsxResolveTypes = tsxResolveTypesModule.tsxResolveTypes ?? tsxResolveTypesModule.default

export default defineConfig({
  plugins: [
    tsxResolveTypes?.({
      defaultPropsToUndefined: ['Boolean'],
    }),
    vueJsx(),
  ],
  resolve: {
    alias: {
      '/@tests': resolvePath('./tests'),
      '@vue/test-utils': resolvePath('./packages/design-web-vue/node_modules/@vue/test-utils/dist/vue-test-utils.esm-bundler.mjs'),
      'vue/server-renderer': resolvePath('./packages/design-web-vue/node_modules/vue/server-renderer/index.js'),
      'vue': resolvePath('./packages/design-web-vue/node_modules/vue/dist/vue.runtime.esm-bundler.js'),
      '@w-sue/cssinjs/cssinjs-utils': resolvePath('./packages/cssinjs/src/cssinjs-utils/index.ts'),
      '@w-sue/cssinjs': resolvePath('./packages/cssinjs/src/index.ts'),
      '@w-sue/design-web-vue': resolvePath('./packages/design-web-vue/src/index.ts'),
    },
  },
})
