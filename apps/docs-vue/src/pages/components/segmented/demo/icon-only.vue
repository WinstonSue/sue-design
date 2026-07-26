<docs lang="zh-CN">
在 Segmented Item 选项中只设置 Icon。
</docs>

<docs lang="en-US">
Set icon without label for Segmented Item.
</docs>

<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const options = [
  { value: 'List', icon: h(BarsOutlined) },
  { value: 'Kanban', icon: h(AppstoreOutlined) },
]
const options2 = [
  { value: 'List' },
  { value: 'Kanban' },
]
</script>

<template>
  <sue-segmented :options="options" />
  <br>
  <br>
  <sue-segmented :options="options2">
    <template #iconRender="{ value }">
      <template v-if="value === 'List'">
        <BarsOutlined />
      </template>
      <template v-else-if="value === 'Kanban'">
        <AppstoreOutlined />
      </template>
    </template>
  </sue-segmented>
</template>
