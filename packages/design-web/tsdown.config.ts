import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'tsdown'
import { tsxResolveTypes } from 'vite-plugin-tsx-resolve-types'

export default defineConfig({
  plugins: [
    tsxResolveTypes({
      defaultPropsToUndefined: ['Boolean'],
    }),
    vueJsx(),
    vue(),
  ],
  entry: [
    'src/**/*.ts',
    'src/**/*.tsx',
    '!src/**/core/**',
    '!src/form/validator/**',
    '!src/input/text-area-core/**',
    '!src/watermark/mutate-observer/**',
    '!src/splitter/resize-observer/**',
    '!src/tooltip/trigger/**',
    '!src/modal/portal/**',
    '!src/menu/overflow/**',
    '!src/tree/virtual-list/**',
    '!src/input-number/mini-decimal/**',
    '!src/color-picker/fast-color/**',
    '!src/**/tests/*',
    '!src/**/*.test.ts',
    '!src/**/*.test.tsx',
    '!src/index.with-locales.ts',
  ],
  unbundle: true,
  format: 'es',
  inlineOnly: false,
  outExtensions() {
    return {
      js: '.js',
      dts: '.d.ts',
    }
  },
  // minify: true,
  clean: false,
  skipNodeModulesBundle: true,
  copy: [
    { from: 'src/style/reset.css', to: 'dist/reset.css' },
  ],
  external: [
    'vue',
    '@ant-design/icons-vue',
    /^@ant-design\/icons-vue\//,
    '@ant-design/icons-svg',
    /^@ant-design\/icons-svg\//,
    '@sue/cssinjs/cssinjs-utils',
    '@sue/cssinjs',
    'csstype',
  ],
})
