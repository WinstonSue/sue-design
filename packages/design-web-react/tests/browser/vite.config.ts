import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  root: new URL('.', import.meta.url).pathname,
  plugins: [react()],
  resolve: { alias: [
    { find: /^@w-sue\/design-web-react$/, replacement: new URL('../../components/index.ts', import.meta.url).pathname },
  ], dedupe: ['react', 'react-dom'] },
  server: { host: '127.0.0.1' },
})
