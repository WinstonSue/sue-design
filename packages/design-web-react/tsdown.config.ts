import react from '@vitejs/plugin-react'
import { defineConfig } from 'tsdown'

export default defineConfig({
  plugins: [react()],
  entry: [
    'components/**/*.ts',
    'components/**/*.tsx',
    '!components/**/core/**',
    '!components/**/__tests__/**',
    '!components/**/demo/**',
    '!components/**/design/**',
    '!components/index.with-locales.tsx',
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
  clean: true,
  skipNodeModulesBundle: true,
  noExternal: [/^@rc-component\/picker(?:\/|$)/, /^@rc-component\/pagination(?:\/|$)/],
  external: [
    'react',
    'react-dom',
    /^react\//,
    /^react-dom\//,
    '@ant-design/cssinjs',
    '@ant-design/cssinjs-utils',
    'lucide-react',
    /^@rc-component\/(?!picker(?:\/|$)|pagination(?:\/|$))/,
    /^@ant-design\//,
    'dayjs',
    'clsx',
    'scroll-into-view-if-needed',
    'throttle-debounce',
    'csstype',
  ],
})
