import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const LIB_DIR = process.env.LIB_DIR || 'components'
const baseDir = LIB_DIR === 'dist' ? 'dist' : 'components'

const r = (p: string) => resolve(__dirname, p)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@w-sue\/design-web-react$/,
        replacement: r(`${baseDir}/index`),
      },
      {
        find: /^@w-sue\/design-web-react\/(.*)$/,
        replacement: r(`${baseDir}/$1`),
      },
      {
        find: /^@w-sue\/cssinjs$/,
        replacement: r('../cssinjs/src/index.ts'),
      },
      {
        find: /^@w-sue\/cssinjs\/(.*)$/,
        replacement: r('../cssinjs/src/$1'),
      },
      { find: /\.(css|less)$/, replacement: 'identity-obj-proxy' },
    ],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: [r('vitest.setup.ts')],
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    exclude: [
      '**/node_modules/**',
      '**/demo.test.*',
      '**/demo-extend.test.*',
      '**/image.test.*',
      '**/node.test.*',
      '**/a11y.test.*',
      '**/type.test.*',
      '**/demo-semantic.test.*',
    ],
    environmentOptions: {
      jsdom: { url: 'http://localhost' },
    },
    pool: 'threads',
    server: {
      deps: {
        inline: [/@rc-component/, /rc-/, /@ant-design/],
      },
    },
  },
})
