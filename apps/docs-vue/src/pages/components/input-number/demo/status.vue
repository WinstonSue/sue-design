<docs lang="zh-CN">
使用 `status` 为 InputNumber 添加状态，可选 `error` 或者 `warning`。
</docs>

<docs lang="en-US">
Add status to InputNumber with `status`, which could be `error` or `warning`.
</docs>

<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space direction="vertical" style="width: 100%;">
    <sue-input-number status="error" style="width: 100%;" />
    <sue-input-number status="warning" style="width: 100%;" />
    <sue-input-number status="error" style="width: 100%;">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input-number>
    <sue-input-number status="warning" style="width: 100%;">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input-number>
  </sue-space>
</template>
