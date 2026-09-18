import { Clock } from '@lucide/vue'
<docs lang="zh-CN">
支持sfc的模式
</docs>

<docs lang="en-US">
support sfc mode
</docs>

<script setup lang="ts">

</script>

<template>
  <div>
    <sue-timeline>
      <sue-timeline-item>
        测试
      </sue-timeline-item>
      <sue-timeline-item color="red">
        <div class="c-primary">
          测试
        </div>
        <template #icon>
          <Clock  />
        </template>
      </sue-timeline-item>
    </sue-timeline>
  </div>
</template>
