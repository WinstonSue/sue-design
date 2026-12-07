<docs lang="zh-CN">
自定义单独的分隔符。
</docs>

<docs lang="en-US">
Customize separator for each other.
</docs>

<script setup lang="ts">
import type { BreadcrumbItemType } from '@w-sue/design-web-vue'

const items: BreadcrumbItemType[] = [
  {
    title: 'Location',
  },
  {
    type: 'separator',
    separator: ':',
  },
  {
    href: '',
    title: 'Application Center',
  },
  {
    type: 'separator',
  },
  {
    href: '',
    title: 'Application List',
  },
  {
    type: 'separator',
  },
  {
    title: 'An Application',
  },
]
</script>

<template>
  <sue-breadcrumb separator="" :items="items" />
</template>
