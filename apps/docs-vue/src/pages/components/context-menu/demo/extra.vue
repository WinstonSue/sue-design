<docs lang="zh-CN">
带有快捷方式的右键菜单。
</docs>

<docs lang="en-US">
The context menu with shortcut.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { SettingOutlined, theme } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: 'My Account',
    disabled: true,
  },
  {
    type: 'divider',
  },
  {
    key: '2',
    label: 'Profile',
    extra: '⌘P',
  },
  {
    key: '3',
    label: 'Billing',
    extra: '⌘B',
  },
  {
    key: '4',
    label: 'Settings',
    icon: SettingOutlined,
    extra: '⌘S',
  },
]

const { token } = theme.useToken()
</script>

<template>
  <sue-context-menu :menu="{ items }">
    <div
      :style="{
        color: token.colorTextTertiary,
        background: token.colorBgLayout,
        height: '200px',
        textAlign: 'center',
        lineHeight: '200px',
      }"
    >
      Right Click on here
    </div>
  </sue-context-menu>
</template>
