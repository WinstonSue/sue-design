<script setup lang="ts">
import { Menu as MenuIcon } from '@lucide/vue'
import type { MenuEmits } from '@w-sue/design-web-vue'

import { version } from '@w-sue/design-web-vue'
import { storeToRefs } from 'pinia'
import { computed, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DocSearch from '@/components/doc-search/index.vue'
import DirectionIcon from '@/components/icons/directionIcon.vue'
import { useMobile } from '@/composables/mobile'
import { useLocale } from '@/composables/use-locale'
import { headerItems, headerLocales } from '@/config/menu/header'
import SwitchBtn from '@/layouts/base/components/switch-btn.vue'
import ThemeBtn from '@/layouts/base/components/theme-btn.vue'
import { useAppStore } from '@/stores/app.ts'

const drawerVisible = ref(false)

const route = useRoute()
const appStore = useAppStore()
const { headerKey, siderMenus, siderKey, siderOpenKeys, siderLocales, locale, direction } = storeToRefs(appStore)
const { t } = useLocale()
const versions = ref([
  {
    label: version,
    value: version,
  },
])
const { isMobile } = useMobile()
const currentVersion = shallowRef(version)
const router = useRouter()

const handleSiderChange: MenuEmits['click'] = (info) => {
  const key = info.key
  if (key) {
    if (appStore.locale === 'zh-CN') {
      router.push({ path: `${key}-cn` })
    }
    else {
      router.push({ path: key })
    }
  }
  drawerVisible.value = false
}

const handleHeaderChange: MenuEmits['click'] = (info) => {
  const key = info.key
  router.push(key)
  appStore.setHeaderKey([key])
}

const itemKeys = headerItems.map(item => item?.key).filter(Boolean) as string[]
const headerPrefixes = [...itemKeys].sort((a, b) => b.length - a.length)
watch(
  () => route.path,
  () => {
    drawerVisible.value = false
    const normalizedPath = route.path.endsWith('-cn')
      ? route.path.slice(0, route.path.length - 3)
      : route.path
    const exclude = ['', '/', route.path, normalizedPath]
    const matched = route.matched?.map(v => v.path).filter(path => !exclude.includes(path))
    appStore.setSiderOpenKeys(matched)
    // check path has -cn
    if (route.path.endsWith('-cn')) {
      const path = route.path.slice(0, route.path.length - 3)
      appStore.setSiderKey([path])
    }
    else {
      appStore.setSiderKey([route.path])
    }
    const matchedHeaderPrefix = headerPrefixes.find(prefix =>
      normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`),
    )
    if (matchedHeaderPrefix) {
      appStore.setHeaderKey([matchedHeaderPrefix])
      return
    }
    const foundKey = itemKeys.find(v => matched?.includes?.(v))
    appStore.setHeaderKey(foundKey ? [foundKey] : [])
  },
  { immediate: true },
)

function changeLocale(value: 1 | 2) {
  const path = route.path
  if (value === 1) {
    if (!path.endsWith('-cn')) {
      const newPath = path === '/' ? '/index-cn' : `${path}-cn`
      router.push({
        path: newPath,
        hash: route.hash,
      })
    }
  }
  else {
    if (path === '/index-cn') {
      router.push({
        path: '/',
        hash: route.hash,
      })
    }
    else if (path.endsWith('-cn')) {
      const newPath = path.slice(0, path.length - 3) || '/'
      router.push({
        path: newPath,
        hash: route.hash,
      })
    }
  }
  appStore.setLocale(value === 1 ? 'zh-CN' : 'en-US')
}
const localeValue = computed(() => {
  return locale.value === 'zh-CN' ? 1 : 2
})

const directionValue = computed(() => {
  return direction.value === 'ltr' ? 1 : 2
})

function changeDirection(value: 1 | 2) {
  appStore.toggleDirection(value === 1 ? 'ltr' : 'rtl')
}

function getHeaderMenuUrl(key: string) {
  return key
}

function isExternalUrl(url: string) {
  return url.startsWith('https://')
}

function getSiderMenuUrl(key: string) {
  if (appStore.locale === 'zh-CN')
    return `${key}-cn`
  return key
}
</script>

<template>
  <header
    class="sue-doc-header sticky top-0 z-1000 w-full backdrop-blur-8px"
  >
    <sue-row>
      <sue-col :xxl="4" :xl="5" :lg="6" :md="6" :sm="24" :xs="24">
        <h1 class="m-0 p-0 flex items-center">
          <sue-button
            v-if="isMobile"
            type="text"
            class="ml-12px text-18px"
            :aria-label="locale === 'zh-CN' ? '打开导航' : 'Open navigation'"
            :aria-expanded="drawerVisible"
            @click="drawerVisible = true"
          >
            <template #icon>
              <MenuIcon  />
            </template>
          </sue-button>
          <router-link class="inline-flex items-center h-(--sue-doc-header-height) line-height-[var(--sue-doc-header-height)] text-18px font-bold sue-color-text hover:sue-color-text of-hidden" :class="[isMobile ? 'pl-4px' : 'pl-40px']" to="/">
            <img src="../../assets/sue-design.svg" class="w-36px h-36px inline-block align-middle" draggable="false" alt="logo">
            <span class="ml-2 c-text">
              Sue Design
            </span>
          </router-link>
        </h1>
      </sue-col>
      <sue-col :xxl="20" :xl="19" :lg="18" :md="18" :sm="0" :xs="0">
        <div class="sue-doc-header-right flex items-center gap-sm" :class="[direction === 'ltr' ? 'pr-[var(--sue-padding)]' : 'pl-[var(--sue-padding)]']">
          <div class="sue-doc-header-search flex items-center m-0" :class="[direction === 'ltr' ? 'b-l-1 b-l-solid b-l-black/6' : 'b-r-1 b-r-solid b-r-black/6']">
            <DocSearch />
          </div>
          <template v-if="!isMobile">
            <sue-menu
              :selected-keys="headerKey"
              class="h-full border-b-none! sue-doc-header-menu"
              mode="horizontal"
              :items="headerItems"
              @click="handleHeaderChange"
            >
              <template #labelRender="{ key, label }">
                <a
                  v-if="isExternalUrl(getHeaderMenuUrl(key as string))"
                  class="sue-doc-header-menu-item-link"
                  :href="getHeaderMenuUrl(key as string)"
                  @click.prevent
                >
                  {{ headerLocales?.[key]?.[locale] ?? label }}
                </a>
                <span v-else class="sue-doc-header-menu-item-link">
                  {{ headerLocales?.[key]?.[locale] ?? label }}
                </span>
              </template>
            </sue-menu>
            <sue-select
              v-model:value="currentVersion"
              :options="versions"
              size="small"
              variant="filled"
              class="min-w-90px"
              :popup-match-select-width="false"
              :get-popup-container="(trigger) => trigger.parentNode"
            />
            <SwitchBtn
              key="lang"
              :value="localeValue"
              :tooltip1="t('layout.header.languageTooltip1')"
              :tooltip2="t('layout.header.languageTooltip2')"
              @click="changeLocale"
            >
              <template #label1>
                中
              </template>
              <template #label2>
                En
              </template>
            </SwitchBtn>
            <SwitchBtn
              key="direction"
              :value="directionValue"
              :tooltip1="t('layout.header.directionTooltip1')"
              :tooltip2="t('layout.header.directionTooltip2')"
              pure
              aria-label="RTL Switch Button"
              @click="changeDirection"
            >
              <template #label1>
                <DirectionIcon class="w-20px" direction="ltr" />
              </template>
              <template #label2>
                <DirectionIcon class="w-20px" direction="rtl" />
              </template>
            </SwitchBtn>
            <ThemeBtn />
          </template>
        </div>
      </sue-col>
    </sue-row>

    <!-- Mobile Drawer -->
    <sue-drawer
      v-model:open="drawerVisible"
      placement="left"
      size="default"
      :closable="true"
      :styles="{ body: { padding: '0' } }"
    >
      <template #title>
        <router-link class="inline-flex items-center text-16px font-bold sue-color-text hover:sue-color-text" to="/" @click="drawerVisible = false">
          <img src="../../assets/sue-design.svg" class="w-28px h-28px inline-block align-middle" draggable="false" alt="logo">
          <span class="ml-2 c-text">Sue Design</span>
        </router-link>
      </template>
      <div class="px-12px pb-12px">
        <DocSearch />
      </div>
      <sue-menu
        :selected-keys="headerKey"
        mode="inline"
        :items="headerItems"
        @click="(info: any) => { handleHeaderChange(info); drawerVisible = false }"
      >
        <template #labelRender="{ key, label }">
          <a
            v-if="isExternalUrl(getHeaderMenuUrl(key as string))"
            class="sue-doc-header-menu-item-link"
            :href="getHeaderMenuUrl(key as string)"
            @click.prevent
          >
            {{ headerLocales?.[key]?.[locale] ?? label }}
          </a>
          <span v-else class="sue-doc-header-menu-item-link">
            {{ headerLocales?.[key]?.[locale] ?? label }}
          </span>
        </template>
      </sue-menu>
      <template v-if="siderMenus.length">
        <sue-divider class="my-8px" />
        <sue-menu
          :items="siderMenus"
          mode="inline"
          :selected-keys="siderKey"
          :open-keys="siderOpenKeys"
          class="sue-doc-drawer-sider-menu"
          @click="handleSiderChange"
        >
          <template #labelRender="{ key, label }">
            <a
              v-if="isExternalUrl(getSiderMenuUrl(key as string))"
              class="sue-doc-header-menu-item-link"
              :href="getSiderMenuUrl(key as string)"
              @click.prevent
            >
              {{ siderLocales?.[key]?.[locale] ?? label }}
            </a>
            <span v-else class="sue-doc-header-menu-item-link">
              {{ siderLocales?.[key]?.[locale] ?? label }}
            </span>
          </template>
          <template #extraRender="{ tag }">
            <template v-if="tag">
              <sue-tag color="success">
                {{ tag }}
              </sue-tag>
            </template>
          </template>
        </sue-menu>
      </template>
      <sue-divider class="my-8px" />
      <div class="flex flex-wrap items-center gap-sm px-16px pb-16px">
        <sue-select
          v-model:value="currentVersion"
          :options="versions"
          size="small"
          variant="filled"
          class="min-w-90px"
          :popup-match-select-width="false"
        />
        <SwitchBtn
          key="lang"
          :value="localeValue"
          :tooltip1="t('layout.header.languageTooltip1')"
          :tooltip2="t('layout.header.languageTooltip2')"
          @click="changeLocale"
        >
          <template #label1>
            中
          </template>
          <template #label2>
            En
          </template>
        </SwitchBtn>
        <SwitchBtn
          key="direction"
          :value="directionValue"
          :tooltip1="t('layout.header.directionTooltip1')"
          :tooltip2="t('layout.header.directionTooltip2')"
          pure
          aria-label="RTL Switch Button"
          @click="changeDirection"
        >
          <template #label1>
            <DirectionIcon class="w-20px" direction="ltr" />
          </template>
          <template #label2>
            <DirectionIcon class="w-20px" direction="rtl" />
          </template>
        </SwitchBtn>
        <ThemeBtn />
      </div>
    </sue-drawer>
  </header>
</template>

<style lang="less">
.sue-doc-header {
  height: var(--sue-doc-header-height);
  background-color: color-mix(in srgb, var(--sue-color-bg-container), transparent 20%);
  backdrop-filter: blur(8px);
}
.sue-doc-header a {
  white-space: nowrap;
  text-decoration: none;
}

.sue-doc-header-right {
  min-width: 0;

  > * {
    flex: none;
    min-width: 0;
    margin: 0;
  }
}

.sue-doc-header-search {
  flex: 0 1 clamp(220px, 24vw, 320px);
}

.sue-doc-header-search .sue-doc-search-bar-container {
  min-width: 0;
}

.sue-doc-header-menu {
  flex: 1 1 0;
  width: 0;
  min-width: 0;
  justify-content: flex-end;
  background-color: transparent !important;

  .sue-menu-item {
    height: var(--sue-doc-header-height);
    line-height: var(--sue-doc-header-height);
  }

  &-item-link {
    color: inherit;
  }
}

.sue-doc-drawer-sider-menu {
  border-inline-end: none !important;
}

.sue-doc-search-bar {
  &-svg {
    position: absolute;
    top: 50%;
    margin-top: 1px;
    //padding-left: 16px;
    inset-inline-start: 16px;
    width: 14px;
    fill: #ced4d9;
    transform: translateY(-50%);
  }

  &-input {
    width: 100%;
    height: 22px;
    border: 0;
    min-width: 0;
    max-width: none;
    padding: 0;
    padding-inline-start: 40px;
    padding-inline-end: 12px;
    font-size: 14px;
    border-radius: 20px;
    box-sizing: border-box;
    outline: none;
    transition: all 0.3s;
    color: var(--sue-color-text);
    background: transparent;
  }
}
</style>
