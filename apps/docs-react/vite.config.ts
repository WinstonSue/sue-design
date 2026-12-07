import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { designWebReactResolvePlugin } from './plugins/resolve-design-web-react'
import { md2reactPlugin } from './plugins/md2react'

const baseUrl = fileURLToPath(new URL('.', import.meta.url))
const require = createRequire(import.meta.url)

function resolvePkgEs(name: string) {
  const root = path.dirname(require.resolve(`${name}/package.json`))
  return path.join(root, 'es/index.js')
}

const componentsRoot = path.resolve(baseUrl, '../../packages/design-web-react/components')
const cssinjsEntry = resolvePkgEs('@ant-design/cssinjs')
const cssinjsUtilsEntry = resolvePkgEs('@ant-design/cssinjs-utils')

export default defineConfig({
  plugins: [designWebReactResolvePlugin(), react(), md2reactPlugin()],
  server: {
    port: 3323,
  },
  resolve: {
    dedupe: ['react', 'react-dom', '@ant-design/cssinjs', '@ant-design/cssinjs-utils'],
    alias: [
      { find: /^@w-sue\/design-spec$/, replacement: path.resolve(baseUrl, '../../packages/design-spec/src/index.ts') },
      { find: '@', replacement: path.resolve(baseUrl, 'src') },
      { find: '@ant-design/cssinjs', replacement: cssinjsEntry },
      { find: '@ant-design/cssinjs-utils', replacement: cssinjsUtilsEntry },
      {
        find: /^@w-sue\/design-web-react\/dist\/(.*)$/,
        replacement: path.resolve(baseUrl, '../../packages/design-web-react/dist/$1'),
      },
      {
        find: /^@w-sue\/design-web-react$/,
        replacement: path.join(componentsRoot, 'index.ts'),
      },
      {
        find: /^@w-sue\/design-web-react\/(.*)$/,
        replacement: `${componentsRoot}/$1`,
      },
      // Third-party packages such as antd-style still import `antd`.
      // Grid stays off the published root entry; the docs shim only restores it here.
      {
        find: /^antd$/,
        replacement: path.resolve(baseUrl, 'src/antd-compat.ts'),
      },
      {
        find: /^antd\/(?:es|lib)\/(.*)$/,
        replacement: `${componentsRoot}/$1`,
      },
    ],
  },
  optimizeDeps: {
    include: [
      '@ant-design/cssinjs',
      '@ant-design/cssinjs-utils',
      'react',
      'react-dom',
      'lucide-react',
      'antd-style',
      'hoist-non-react-statics',
    ],
    exclude: ['@w-sue/design-web-react', 'antd'],
  },
})
