import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      external: [
        'react',
        'react-dom',
        /^react\//,
        /^react-dom\//,
        /^dayjs/,
      ],
      output: {
        exports: 'named',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          dayjs: 'dayjs',
        },
      },
    },
    emptyOutDir: false,
    lib: {
      entry: 'components/index.ts',
      name: 'SueDesignWebReact',
      fileName: () => 'design-web-react.js',
      formats: ['umd'],
    },
  },
})
