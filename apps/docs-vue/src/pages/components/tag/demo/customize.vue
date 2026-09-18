import { CircleX } from '@lucide/vue'
<docs lang="zh-CN">
可用 `closeIcon` 自定义关闭按钮。
</docs>

<docs lang="en-US">
The close icon can be customized using `closeIcon`.
</docs>

<script setup lang="ts">

</script>

<template>
  <sue-flex gap="small" align="center" wrap>
    <sue-tag closable close-icon="关闭">
      Tag 1
    </sue-tag>
    <sue-tag closable>
      Tag 2
      <template #closeIcon>
        <CircleX  />
      </template>
    </sue-tag>
  </sue-flex>
</template>
