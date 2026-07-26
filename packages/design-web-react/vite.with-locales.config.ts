import type { UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(
  () => {
    const format = process.env.WITH_LOCALES_FORMAT === 'umd' ? 'umd' : 'es'
    const isUmd = format === 'umd'

    return {
      plugins: [react()],
      build: {
        rolldownOptions: {
          external: isUmd
            ? ['react', 'react-dom', /^react\//, /^react-dom\//, /^dayjs/]
            : ['react', 'react-dom', /^react\//, /^react-dom\//],
          output: {
            entryFileNames: isUmd
              ? 'design-web-react-with-locales.js'
              : 'design-web-react-with-locales.esm.js',
            exports: 'named',
            ...(isUmd
              ? {
                  globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM',
                    dayjs: 'dayjs',
                  },
                }
              : {}),
          },
        },
        emptyOutDir: false,
        lib: {
          entry: 'components/index.with-locales.tsx',
          formats: [format],
          ...(isUmd ? { name: 'SueDesignWebReact' } : {}),
          fileName: () =>
            isUmd ? 'design-web-react-with-locales.js' : 'design-web-react-with-locales.esm.js',
        },
      },
    } as UserConfig
  },
)
