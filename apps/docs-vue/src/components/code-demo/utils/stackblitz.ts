import sdk from '@stackblitz/sdk'
import vitePluginVuePkg from '@vitejs/plugin-vue/package.json'
import vueTsconfigPkg from '@vue/tsconfig/package.json'
import dayjsPkg from 'dayjs/package.json'
import typescriptPkg from 'typescript/package.json'
import vueTscPkg from 'vue-tsc/package.json'
import vuePkg from 'vue/package.json'
import antdvPkg from '../../../../../../packages/design-web-vue/package.json'

function genFilesMap(title: string, code: string) {
  return {
    'package.json': JSON.stringify({
      name: 'sue-design-demo',
      version: antdvPkg.version,
      private: true,
      dependencies: {
        '@w-sue/design-spec': antdvPkg.version,
        '@w-sue/design-web-vue': antdvPkg.version,
        'dayjs': `^${dayjsPkg.version}`,
        'vue': `^${vuePkg.version}`,
      },
      devDependencies: {
        '@vitejs/plugin-vue': `^${vitePluginVuePkg.version}`,
        '@vue/tsconfig': `^${vueTsconfigPkg.version}`,
        'typescript': `^${typescriptPkg.version}`,
        'vite': `^7.3.1`,
        'vue-tsc': `^${vueTscPkg.version}`,
      },
      scripts: {
        dev: 'vite',
        build: 'vue-tsc && vite build',
        preview: 'vite preview',
      },
    }, null, 2),
    'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`,
    'vite.config.ts': `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
})`,
    'src/main.ts': `import { createApp } from 'vue';
import App from './App.vue';
import sueDesign from '@w-sue/design-web-vue';
import '@w-sue/design-spec/reset.css';

const app = createApp(App);
app.use(sueDesign);
app.mount('#app');`,
    'src/Demo.vue': code,
    'src/App.vue': `<script setup lang="ts">
import Demo from './Demo.vue'
</script>

<template>
  <div class="container">
    <Demo />
  </div>
</template>

<style scoped>
.container {
  padding: 24px;
}
</style>`,
    'src/vite-env.d.ts': '/// <reference types="vite/client" />',
    'tsconfig.json': JSON.stringify({
      extends: '@vue/tsconfig/tsconfig.dom.json',
      compilerOptions: {
        baseUrl: '.',
        types: ['vite/client', '@w-sue/design-web-vue/global'],
        strict: true,
        noFallthroughCasesInSwitch: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        erasableSyntaxOnly: true,
        noUncheckedSideEffectImports: true,
      },
      include: ['src/**/*.ts', 'src/**/*.vue'],
    }, null, 2),
  }
}

export function openStackBlitz(
  title: string,
  code: string,
) {
  const files = genFilesMap(title, code)

  sdk.openProject({
    title,
    description: 'Sue Design Demo',
    template: 'node',
    files,
  }, {
    openFile: 'src/Demo.vue',
  })
}

export function iframeStackBlitz(
  elementId: string | HTMLElement,
  title: string,
  code: string,
) {
  const files = genFilesMap(title, code)
  return sdk.embedProject(elementId, {
    title,
    description: 'Sue Design Demo',
    template: 'javascript',
    files,
  }, {
    openFile: 'src/Demo.vue',
    showSidebar: false,
    hideNavigation: true,
    hideExplorer: true,
    height: 500,
    view: 'editor',
  })
}
