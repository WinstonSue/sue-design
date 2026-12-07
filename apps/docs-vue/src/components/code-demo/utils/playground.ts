export const baseConfig = {
  'App.vue': '',
  'design-web-vue.js': `import DesignWebVue from '@w-sue/design-web-vue'
import { getCurrentInstance } from 'vue'

let installed = false
await loadStyle()

export function setupDesignWebVue() {
  if (installed) return
  const instance = getCurrentInstance()
  instance.appContext.app.use(DesignWebVue)
  installed = true
}

export function loadStyle() {
  const styles = [
    'https://cdn.jsdelivr.net/npm/@w-sue/design-spec@latest/spec-assets/reset.css',
    'https://cdn.jsdelivr.net/npm/@w-sue/design-web-vue@latest/dist/sue.css',
  ].map((style) => {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = style
      link.addEventListener('load', resolve)
      link.addEventListener('error', reject)
      document.body.append(link)
    })
  })
  return Promise.allSettled(styles)
}
`,
  'tsconfig.json': `{
  "compilerOptions": {
    "target": "ESNext",
    "jsx": "preserve",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "types": ["@w-sue/design-web-vue/global.d.ts"],
    "allowImportingTsExtensions": true,
    "allowJs": true,
    "checkJs": true
  },
  "vueCompilerOptions": {
    "target": 3.3
  }
}
`,
  'PlaygroundMain.vue': `<script setup>
import { theme } from '@w-sue/design-web-vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { setupDesignWebVue } from './design-web-vue.js'
import App from './App.vue'
setupDesignWebVue()

const { darkAlgorithm, defaultAlgorithm } = theme
const isDark = ref(document.documentElement.classList.contains('dark'))

const themeConfig = computed(() => ({
  algorithm: isDark.value ? darkAlgorithm : defaultAlgorithm,
}))

let observer
onMounted(() => {
  observer = new MutationObserver(() => {
    isDark.value = document.documentElement.classList.contains('dark')
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <sue-config-provider :theme="themeConfig">
    <App />
  </sue-config-provider>
</template>
`,
  'import-map.json': `{
  "imports": {
    "vue": "https://cdn.jsdelivr.net/npm/@vue/runtime-dom@latest/dist/runtime-dom.esm-browser.js",
    "@vue/shared": "https://cdn.jsdelivr.net/npm/@vue/shared@latest/dist/shared.esm-bundler.js",
    "@w-sue/design-web-vue": "https://cdn.jsdelivr.net/npm/@w-sue/design-web-vue@latest/dist/design-web-vue.esm.js",
    "@w-sue/design-web-vue/": "https://cdn.jsdelivr.net/npm/@w-sue/design-web-vue@latest/"
  },
  "scopes": {}
}`,
  '_o': {},
}
function toBase64(str: string) {
  const bytes = new TextEncoder().encode(str)
  let binary = ''
  bytes.forEach(b => binary += String.fromCharCode(b))
  return btoa(binary)
}

export function loadPlaygroundUrl(code: string) {
  const baseUrl = 'https://play.@sue/design-web-vue.com/#'
  const defaultCode = `<script setup lang="ts">
import { version as designWebVueVersion } from '@w-sue/design-web-vue'
import { ref, version as vueVersion } from 'vue'

const msg = ref('Hello World!')
</script>

<template>
  <h1>{{ msg }}</h1>
  <sue-input v-model:value="msg" />

  <p>@w-sue/design-web-vue {{ designWebVueVersion }} + Vue {{ vueVersion }}</p>
</template>
`
  baseConfig['App.vue'] = code || defaultCode
  const base64Code = toBase64(JSON.stringify(baseConfig))
  return baseUrl + base64Code
}
