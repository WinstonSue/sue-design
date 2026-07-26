<docs lang="zh-CN">
图标放在文字前面。
</docs>

<docs lang="en-US">
The icon should be placed in front of the text.
</docs>

<script lang="ts" setup>
import type { BreadcrumbItemType } from '@sue/design-web-vue'
import { HomeOutlined, UserOutlined } from '@sue/design-web-vue'

const items: BreadcrumbItemType[] = [
  {
    href: '',
  },
  {
    href: '',
  },
  {
    title: 'Application',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items">
    <template #titleRender="{ index }">
      <template v-if="index === 0">
        <HomeOutlined />
      </template>
      <template v-if="index === 1">
        <UserOutlined />
        <span>Application List</span>
      </template>
    </template>
  </sue-breadcrumb>
</template>
