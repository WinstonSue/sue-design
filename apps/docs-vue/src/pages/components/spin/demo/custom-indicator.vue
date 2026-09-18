import { Loader2 } from '@lucide/vue'
<docs lang="zh-CN">
使用自定义指示符。
</docs>

<docs lang="en-US">
Use custom loading indicator.
</docs>

<script setup lang="ts">

</script>

<template>
  <sue-flex align="center" gap="middle">
    <sue-spin size="small">
      <template #indicator>
        <Loader2 spin />
      </template>
    </sue-spin>
    <sue-spin>
      <template #indicator>
        <Loader2 spin />
      </template>
    </sue-spin>
    <sue-spin size="large">
      <template #indicator>
        <Loader2 spin />
      </template>
    </sue-spin>
    <sue-spin>
      <template #indicator>
        <Loader2 spin style="font-size: 48px" />
      </template>
    </sue-spin>
  </sue-flex>
</template>
