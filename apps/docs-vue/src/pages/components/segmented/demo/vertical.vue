import { LayoutGrid, Menu as MenuIcon } from '@lucide/vue'
<docs lang="zh-CN">
垂直方向。
</docs>

<docs lang="en-US">
Make it vertical.
</docs>

<script setup lang="ts">

const iconObj: Record<string, any> = {
  List: Menu,
  Kanban: LayoutGrid,
}
</script>

<template>
  <sue-segmented
    orientation="vertical"
    :options="[
      { value: 'List' },
      { value: 'Kanban' },
    ]"
  >
    <template #iconRender="{ value }">
      <component :is="iconObj[value]" v-if="iconObj[value]" />
    </template>
  </sue-segmented>
</template>
