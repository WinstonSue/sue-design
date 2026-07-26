<docs lang="zh-CN">
使用 `popupRender` 对下拉菜单进行自由扩展。如果你并不需要 Menu 内容，请直接使用 Popover 组件。
</docs>

<docs lang="en-US">
Customize the dropdown menu via `popupRender`. If you don't need the Menu content, use the Popover component directly.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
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

const href: Record<string, string> = {
  1: 'https://www.antgroup.com',
  2: 'https://www.aliyun.com',
  3: 'https://www.luohanacademy.com',
}

const { token } = theme.useToken()

const contentStyle = computed(() => ({
  backgroundColor: token.value.colorBgElevated,
  borderRadius: token.value.borderRadiusLG,
  boxShadow: token.value.boxShadowSecondary,
}))

const menuStyle = {
  boxShadow: 'none',
}
</script>

<template>
  <yc-dropdown :menu="{ items }">
    <template #popupRender="menu">
      <div :style="contentStyle">
        <component :is="menu" :style="menuStyle" />
        <yc-divider style="margin: 0" />
        <yc-space style="padding: 8px">
          <yc-button type="primary">
            Click me!
          </yc-button>
        </yc-space>
      </div>
    </template>
    <a @click.prevent>
      <yc-space>
        Hover me
        <DownOutlined />
      </yc-space>
    </a>
    <template #labelRender="item">
      <template v-if="item && ['1', '2', '3'].includes(item.key as string)">
        <a target="_blank" rel="noopener noreferrer" :href="href[item.key as string]">
          {{ item?.label }}
        </a>
      </template>
    </template>
  </yc-dropdown>
</template>
