<docs lang="zh-CN">
带气泡卡片的例子。
</docs>

<docs lang="en-US">
With Popover.
</docs>

<script setup lang="ts">
defineOptions({ name: 'Popover' })
</script>

<template>
  <sue-popover>
    <template #content>
      <sue-qrcode value="https://design.example" :bordered="false" />
    </template>
    <sue-button type="primary">
      Hover me
    </sue-button>
  </sue-popover>
</template>
