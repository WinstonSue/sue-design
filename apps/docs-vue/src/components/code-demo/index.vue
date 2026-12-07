<script setup lang="ts">

import { Check, Copy as CopyIcon, Zap } from '@lucide/vue'
import { aquaBlue, atomDark } from '@codesandbox/sandpack-themes'
import { useClipboard, useDebounceFn } from '@vueuse/core'
import { SandpackProvider } from 'sandpack-vue3'
import demos from 'virtual:demos'
import type { CSSProperties } from 'vue'
import { computed, defineAsyncComponent, markRaw, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import CodeEditorBridge from '@/components/code-demo/code-editor-bridge.vue'
import ExpandIcon from '@/components/code-demo/expand-icon.vue'
import CodeIframe from '@/components/code-demo/iframe.vue'
import { compileSfcSource } from '@/components/code-demo/utils/compileSfc'
import { getId } from '@/components/code-demo/utils/getId'
import ExternalLink from '@/components/icons/external-link.vue'
import { useLocale } from '@/composables/use-locale'
import { useAppStore } from '@/stores/app.ts'
import antdvPkg from '../../../../../packages/design-web-vue/package.json'
import { openStackBlitz } from './utils/stackblitz'

type DemoCodeType = 'ts' | 'js'

interface DemoMeta {
  component?: any
  locales?: Record<string, {
    html?: string
    title?: string
  }>
  source?: string
  jsSource?: string
  html?: string
  jsHtml?: string
}

defineOptions({
  name: 'Demo',
})
const { src, compact, background, simplify, debug } = defineProps<{
  src: string
  iframe?: string
  compact?: boolean
  background?: string
  simplify?: boolean
  /** Debug demos are shown in development only and hidden in the production docs build. */
  debug?: boolean
}>()

// Debug demos are visible while developing but stripped from the production docs.
const hidden = computed(() => Boolean(debug) && import.meta.env.PROD)
const demo = computed<DemoMeta | undefined>(() => demos[src])
const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const { t } = useLocale()

const codeType = computed<DemoCodeType>({
  get() {
    return appStore.demoCodeType
  },
  set(value) {
    appStore.setDemoCodeType(value)
  },
})

const hasJsSource = computed(() => {
  const jsSource = demo.value?.jsSource?.trim()
  return Boolean(jsSource)
})

const activeCodeType = computed<DemoCodeType>({
  get() {
    if (codeType.value === 'js' && hasJsSource.value)
      return 'js'
    return 'ts'
  },
  set(value) {
    codeType.value = value
  },
})

const activeSourceCode = computed(() => {
  if (activeCodeType.value === 'js')
    return demo.value?.jsSource ?? demo.value?.source ?? ''
  return demo.value?.source ?? ''
})

const description = computed(() => {
  const locales = demo.value?.locales ?? {}
  const localeData = locales[appStore.locale] || {}
  return localeData?.html ?? ''
})
const component = computed(() => typeof demo.value?.component === 'function' ? defineAsyncComponent(demo.value.component) : demo.value?.component)
const id = computed(() => {
  if (!src)
    return ''
  return getId(src)
})
const showCode = shallowRef(false)
const liveComponent = shallowRef<any>(null)
const compileError = shallowRef<string | null>(null)
const currentCode = shallowRef<string | null>(null)
const editorBridgeRef = shallowRef<{ resetCode: (code: string) => void }>()

function handleShowCode() {
  showCode.value = !showCode.value
  if (!showCode.value) {
    // Revert to original when code collapsed
    liveComponent.value = null
    compileError.value = null
    currentCode.value = null
  }
}

// Reset live component and editor code when tab changes
watch(activeCodeType, () => {
  liveComponent.value = null
  compileError.value = null
  currentCode.value = null
  editorBridgeRef.value?.resetCode(activeSourceCode.value)
})

const handleCodeChange = useDebounceFn(async (newCode: string) => {
  currentCode.value = newCode
  // Code matches original source (e.g. after tab switch reset), skip compilation
  if (newCode === activeSourceCode.value) {
    liveComponent.value = null
    compileError.value = null
    return
  }
  const { component: comp, error } = await compileSfcSource(newCode)
  if (comp) {
    liveComponent.value = markRaw(comp)
    compileError.value = null
  }
  else {
    compileError.value = error
  }
}, 300)

const sandpackTheme = computed(() => appStore.darkMode ? atomDark : aquaBlue)

const sandpackFiles = computed(() => ({
  '/src/App.vue': activeSourceCode.value,
}))
const active = computed(() => route.hash === `#${id.value}`)
function handleScroll(e: Event) {
  e.preventDefault()
  e.stopPropagation()
  router.push({
    path: route.path,
    hash: `#${id.value}`,
  })
}

const titleRef = shallowRef<HTMLElement>()

function handleStackBlitz() {
  if (activeSourceCode.value) {
    const title = `${titleRef.value?.textContent || 'Sue Design Demo'} - @w-sue/design-web-vue@${antdvPkg.version}`
    openStackBlitz(title, activeSourceCode.value)
  }
}

const demoStyle = computed(() => {
  const styles: CSSProperties = {}
  if (compact) {
    styles.padding = '0px'
    styles.overflow = 'hidden'
  }
  if (background) {
    styles.backgroundColor = background === 'grey' ? 'var(--docs-bg)' : background
  }
  return styles
})

const copySource = computed(() => currentCode.value ?? activeSourceCode.value)

const { copied, copy } = useClipboard({
  source: copySource,
  legacy: true,
})

const cls = computed(() => {
  const cls: string[] = []
  if (active.value) {
    cls.push('border-primary')
  }
  if (compact) cls.push('sue-doc-demo-box-compact')
  if (simplify) {
    cls.push('sue-doc-demo-box-simplify')
  }
  if (debug) {
    cls.push('sue-doc-demo-box-debug')
  }
  return cls
})

</script>

<template>
  <section v-if="!hidden" :id="id" class="sue-doc-demo-box border-solid border-color-split border-1px" :class="cls">
    <template v-if="simplify">
      <section class="vp-raw sue-doc-demo-box-demo" :style="demoStyle">
        <component :is="component" v-if="demo?.component" />
      </section>
    </template>
    <template v-else>
      <!-- Preview area: always visible, shows live-compiled or original component -->
      <section v-if="!iframe" class="vp-raw sue-doc-demo-box-demo" :style="demoStyle">
        <Suspense>
          <component :is="liveComponent || component" v-if="liveComponent || demo?.component" />
          <template #fallback>
            <sue-skeleton active :paragraph="{ rows: 5 }" />
          </template>
        </Suspense>
      </section>
      <template v-else>
        <CodeIframe :src="id" :height="iframe" />
      </template>
      <!-- Compile error hint -->
      <div v-if="compileError && showCode" class="sue-doc-demo-box-compile-error">
        <pre>{{ compileError }}</pre>
      </div>
      <!-- Meta: title, description, actions -->
      <section class="sue-doc-demo-box-meta markdown">
        <div class="sue-doc-demo-box-title">
          <a ref="titleRef" :href="`#${id}`" @click="handleScroll">
            <slot />
          </a>
        </div>
        <div v-if="description" class="pt-18px pb-24px px-12px sue-doc-demo-box-meta-description">
          <div v-html="description" />
        </div>
        <sue-flex class="sue-doc-demo-box-actions " wrap gap="middle">
          <button type="button" class="sue-doc-demo-box-code-action" :aria-label="t('ui.codeDemo.action.stackblitz')" @click="handleStackBlitz">
            <sue-tooltip :title="t('ui.codeDemo.action.stackblitz')">
              <Zap :size="16" />
            </sue-tooltip>
          </button>
          <a class="sue-doc-demo-box-code-action" :aria-label="t('ui.codeDemo.action.externalLink')" :href="`/~demos/${id}`" target="_blank" rel="noopener norreferrer">
            <sue-tooltip :title="t('ui.codeDemo.action.externalLink')">
              <ExternalLink />
            </sue-tooltip>
          </a>
          <button type="button" class="sue-doc-demo-box-code-action" :aria-label="t(`ui.codeDemo.action.${copied ? 'copied' : 'copy'}`)" @click="copy()">
            <sue-tooltip :title="t(`ui.codeDemo.action.${copied ? 'copied' : 'copy'}`)">
              <Check v-if="copied" :size="16" /><CopyIcon v-else :size="16" />
            </sue-tooltip>
          </button>
          <button type="button" class="sue-doc-demo-box-expand-icon sue-doc-demo-box-code-action" :aria-label="t(`ui.codeDemo.action.${showCode ? 'expandedCode' : 'expandCode'}`)" :aria-expanded="showCode" @click="handleShowCode">
            <sue-tooltip :title="t(`ui.codeDemo.action.${showCode ? 'expandedCode' : 'expandCode'}`)">
              <ExpandIcon :expanded="showCode" />
            </sue-tooltip>
          </button>
        </sue-flex>
      </section>
      <!-- Code editor (only when expanded) -->
      <template v-if="showCode">
        <div class="sue-doc-demo-box-code-tabs">
          <sue-tabs
            v-model:active-key="activeCodeType"
            centered
            size="small"
          >
            <sue-tab-pane key="ts" :tab="t('ui.codeDemo.type.typescript')" />
            <sue-tab-pane key="js" :tab="t('ui.codeDemo.type.javascript')" />
          </sue-tabs>
        </div>
        <div class="sue-doc-demo-box-code">
          <sue-tooltip :title="t(`ui.codeDemo.action.${copied ? 'copied' : 'copy'}`)">
            <button type="button" :aria-label="t('ui.codeDemo.action.copy')" class="sue-doc-demo-box-code-copy" :class="copied ? 'sue-doc-demo-box-code-copied' : ''" @click="copy()">
              <CopyIcon v-if="!copied" :size="16" />
              <Check v-else :size="16" />
            </button>
          </sue-tooltip>
          <SandpackProvider
            template="vite-vue-ts"
            :files="sandpackFiles"
            :theme="sandpackTheme"
            :options="{ autorun: false }"
          >
            <CodeEditorBridge
              ref="editorBridgeRef"
              @update:code="handleCodeChange"
            />
          </SandpackProvider>
        </div>
        <!-- Collapse button at bottom -->
        <button type="button" class="sue-doc-demo-box-collapse-btn" @click="handleShowCode">
          <ExpandIcon :expanded="showCode" />
          <span>{{ t('ui.codeDemo.action.expandedCode') }}</span>
        </button>
      </template>
    </template>
  </section>
</template>

<style lang="less" scoped>
.sue-doc-demo-box {
  @apply bg-container;

  break-inside: avoid;
  display: flow-root;

  // Debug demos (dev only) get a purple border to stand out, matching antd.
  &-debug {
    border-color: #d3adf7;
  }

  &-debug &-title a {
    color: #722ed1;
  }
  border-radius: 8px;
  transition: 0.2s;
  box-sizing: border-box;
  position: relative;

  &-demo {
    @apply bg-container;
    padding: 42px 24px 50px;
    border-radius: 8px 8px 0 0;
    border-bottom: 1px solid var(--sue-color-split);
  }

  &-compile-error {
    padding: 8px 16px;
    background: var(--sue-color-error-bg);
    border-top: 1px solid var(--sue-color-error-border);
    font-size: 12px;
    color: var(--sue-color-error);
    overflow: auto;
    max-height: 120px;

    pre {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-all;
    }
  }

  &-simplify {
    border-radius: 0;
    margin-bottom: 0;
    border: none;
    background: transparent;

    .sue-doc-demo-box-demo {
      padding: 0;
      border-bottom: 0;
      background: transparent;
    }
  }

  &-meta.markdown {
    position: relative;
    width: 100%;
    font-size: 14px;
    border-radius: 0 0 6px 6px;
    transition: background-color 0.4s;

    h4,
    p {
      margin: 0;
    }
  }

  &-title {
    @apply ml-16px;
    background-color: var(--sue-color-bg-container);
    position: absolute;
    top: -16px;
    padding: 1px 8px;
    border-radius: 6px 6px 0 0;
    transition: background-color 0.4s;

    a {
      color: inherit;
      text-decoration: none;
    }

    &-edit {
      font-size: 16px;
      display: inline-flex;
      align-items: center;
    }

    :deep(svg) {
      width: 1em;
      height: 1em;
    }
  }

  &-actions {
    display: flex;
    justify-content: center;
    padding: 12px 0;
    border-top: 1px dashed var(--sue-color-split);
    opacity: 0.7;
    transition: opacity 0.3s;

    .sue-doc-demo-box-code-action {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      font-size: 16px;
      @apply color-text-secondary;
      cursor: pointer;
      transition: 0.24s;

      :deep(svg) {
        width: 1em;
        height: 1em;
      }
    }
  }

  &-collapse-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 0;
    width: 100%;
    border: 0;
    font-family: inherit;
    border-top: 1px dashed var(--sue-color-split);
    cursor: pointer;
    color: var(--sue-color-text-secondary);
    font-size: 13px;
    transition: color 0.2s;

    &:hover {
      color: var(--sue-color-primary);
    }
  }

  &-code {
    position: relative;
    line-height: 2;

    // Remove sandpack wrapper backgrounds and borders
    :deep(.sp-wrapper) {
      background: transparent !important;
    }

    :deep(.sp-layout) {
      background: transparent !important;
      border: none !important;
    }

    :deep(.cm-editor) {
      background: transparent;
      font-size: 14px;

      .cm-content {
        line-height: 2;
      }

      .cm-activeLine,
      .cm-activeLineGutter {
        background: transparent;
      }
    }

    :deep(.cm-gutters) {
      background: transparent;
      border: none;
    }

    :deep(.sp-stack) {
      height: auto !important;
      background: transparent;
    }

    // Override sandpack code editor surface background
    :deep([class*='sp-code-editor']) {
      background: transparent !important;
    }

    // Hide sandpack's built-in Run button and Read-only badge
    :deep(.sp-button),
    :deep(.sp-read-only) {
      display: none;
    }

    &-tabs {
      border-top: 1px dashed var(--sue-color-split);

      :deep(.sue-tabs-nav) {
        @apply mb-0;
      }
    }

    &-copy {
      position: absolute;
      right: 10px;
      top: 10px;
      font-size: 16px;
      cursor: pointer;
      color: var(--sue-color-icon);
      z-index: 10;

      :deep(svg) {
        width: 1em;
        height: 1em;
      }
    }

    &-copied {
      color: var(--sue-color-success);
    }
  }
}
</style>
