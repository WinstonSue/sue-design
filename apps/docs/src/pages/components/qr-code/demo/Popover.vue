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
  <yc-popover>
    <template #content>
      <yc-qrcode value="https://ant.design" :bordered="false" />
    </template>
    <yc-button type="primary">
      Hover me
    </yc-button>
  </yc-popover>
</template>
