import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
const vueRequire = createRequire(new URL('../../../design-web-vue/package.json', import.meta.url));
export default defineConfig({
  root: new URL('../../../../', import.meta.url).pathname,
  oxc: { jsx: { runtime: 'automatic', importSource: 'react' } },
  resolve: { alias: [{ find: /^vue$/, replacement: vueRequire.resolve('vue/dist/vue.runtime.esm-bundler.js') }] },
  server: { host: '127.0.0.1', fs: { allow: [new URL('../../../../', import.meta.url).pathname] } },
});
