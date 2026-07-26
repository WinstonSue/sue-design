import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const r = (p: string) => resolve(__dirname, p)

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'node',
    include: ['scripts/style/extract-runner.test.ts'],
    pool: 'forks',
    fileParallelism: false,
    testTimeout: 120_000,
    server: {
      deps: {
        inline: [/@rc-component/, /rc-/, /@ant-design/],
      },
    },
  },
})
