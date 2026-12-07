<docs lang="zh-CN">
使用 `popupRender` 对右键菜单进行自由扩展。如果你并不需要 Menu 内容，请直接使用 Popover 组件。
</docs>

<docs lang="en-US">
Customize the context menu via `popupRender`. If you don't need the Menu content, use the Popover component directly.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@w-sue/design-web-vue'
import { theme } from '@w-sue/design-web-vue'
import { computed } from 'vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: '1st menu item',
  },
  {
    key: '2',
    label: '2nd menu item (disabled)',
    disabled: true,
  },
  {
    key: '3',
    label: '3rd menu item (disabled)',
    disabled: true,
  },
]

const { token } = theme.useToken()

const contentStyle = computed(() => ({
  backgroundColor: token.value.colorBgElevated,
  borderRadius: token.value.borderRadiusLG,
  boxShadow: token.value.boxShadowSecondary,
}))

const menuStyle = {
  boxShadow: 'none',
}

const areaStyle = computed(() => ({
  color: token.value.colorTextTertiary,
  background: token.value.colorBgLayout,
  height: '200px',
  textAlign: 'center',
  lineHeight: '200px',
}))
</script>

<template>
  <sue-context-menu :menu="{ items }">
    <template #popupRender="menu">
      <div :style="contentStyle">
        <component :is="menu" :style="menuStyle" />
        <sue-divider style="margin: 0" />
        <sue-space style="padding: 8px">
          <sue-button type="primary">
            Click me!
          </sue-button>
        </sue-space>
      </div>
    </template>
    <div :style="areaStyle">
      Right Click on here
    </div>
  </sue-context-menu>
</template>
