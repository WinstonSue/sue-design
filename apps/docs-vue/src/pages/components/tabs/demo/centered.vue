<docs lang="zh-CN">
标签居中展示。
</docs>

<docs lang="en-US">
Centered tabs.
</docs>

<script setup lang="ts">
import type { TabsProps } from '@w-sue/design-web-vue'

const items: TabsProps['items'] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab Pane ${id}`,
  }
})
</script>

<template>
  <sue-tabs centered :items="items" />
</template>
