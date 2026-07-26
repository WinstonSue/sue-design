<docs lang="zh-CN">
有图标的标签。
</docs>

<docs lang="en-US">
The Tab with Icon.
</docs>

<script setup lang="ts">
import type { TabsProps } from '@sue/design-web-vue'
import { AndroidOutlined, AppleOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const icons = [AppleOutlined, AndroidOutlined]

const items: TabsProps['items'] = icons.map((Icon, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Tab ${id}`,
    icon: () => h(Icon),
  }
})
</script>

<template>
  <sue-tabs default-active-key="2" :items="items" />
</template>
