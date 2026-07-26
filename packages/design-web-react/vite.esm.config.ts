import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      external: ['react', 'react-dom', /^react\//, /^react-dom\//],
      output: {
        globals: {
          react: 'react',
          'react-dom': 'react-dom',
        },
      },
    },
    emptyOutDir: false,
    lib: {
      entry: 'components/index.ts',
      name: 'SueDesignWebReact',
      fileName: () => 'design-web-react.esm.js',
      formats: ['es'],
    },
  },
})
