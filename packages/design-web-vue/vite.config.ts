import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite'
import { tsxResolveTypes } from 'vite-plugin-tsx-resolve-types'

export default defineConfig({
  plugins: [
    tsxResolveTypes({
      defaultPropsToUndefined: ['Boolean'],
    }),
    vueJsx(),
  ],
  build: {
    rolldownOptions: {
      external: [
        'vue',
        /^dayjs/,
      ],
      output: {
        exports: 'named',
        globals: {
          'vue': 'Vue',
          'dayjs': 'dayjs',
          'dayjs/plugin/advancedFormat.js': 'dayjs_plugin_advancedFormat',
          'dayjs/plugin/customParseFormat.js': 'dayjs_plugin_customParseFormat',
          'dayjs/plugin/localeData.js': 'dayjs_plugin_localeData',
          'dayjs/plugin/weekday.js': 'dayjs_plugin_weekday',
          'dayjs/plugin/weekOfYear.js': 'dayjs_plugin_weekOfYear',
          'dayjs/plugin/weekYear.js': 'dayjs_plugin_weekYear',
        },
      },
    },
    emptyOutDir: false,
    lib: {
      entry: 'src/index.ts',
      name: 'SueDesignWebVue',
      fileName: () => 'design-web-vue.js',
      formats: ['umd'],
    },
  },
})
