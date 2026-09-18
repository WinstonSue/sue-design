import { CircleHelp } from '@lucide/vue'
<docs lang="zh-CN">
通过 `type` 改变悬浮按钮的类型。
</docs>

<docs lang="en-US">
Change the type of the FloatButton with the `type` property.
</docs>

<script setup lang="ts">

</script>

<template>
  <sue-float-button type="primary" style="inset-inline-end: 24px;">
    <template #icon>
      <CircleHelp  />
    </template>
  </sue-float-button>
  <sue-float-button type="default" style="inset-inline-end: 94px;">
    <template #icon>
      <CircleHelp  />
    </template>
  </sue-float-button>
</template>
