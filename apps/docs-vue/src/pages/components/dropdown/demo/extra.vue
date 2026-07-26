<docs lang="zh-CN">
带有快捷方式的下拉菜单。
</docs>

<docs lang="en-US">
The dropdown menu with shortcut.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined, SettingOutlined } from '@sue/design-web-vue'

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
</script>

<template>
  <sue-dropdown :menu="{ items }">
    <a @click.prevent>
      <sue-space>
        Hover me
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
