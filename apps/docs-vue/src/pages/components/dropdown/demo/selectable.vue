<docs lang="zh-CN">
添加 `menu` 中的 `selectable` 属性可以开启选择能力。
</docs>

<docs lang="en-US">
Configure the `selectable` property in `menu` to enable selectable ability.
</docs>

<script setup lang="ts">
import type { MenuItemType } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'

const items: MenuItemType[] = [
  {
    key: '1',
    label: 'Item 1',
  },
  {
    key: '2',
    label: 'Item 2',
  },
  {
    key: '3',
    label: 'Item 3',
  },
]
</script>

<template>
  <sue-dropdown
    :menu="{
      items,
      selectable: true,
      defaultSelectedKeys: ['3'],
    }"
  >
    <a>
      <sue-space>
        Selectable
        <DownOutlined />
      </sue-space>
    </a>
  </sue-dropdown>
</template>
