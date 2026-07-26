<docs lang="zh-CN">
使用 `status` 为 Input 添加状态，可选 `error` 或者 `warning`。
</docs>

<docs lang="en-US">
Add status to Input with `status`, which could be `error` or `warning`.
</docs>

<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space direction="vertical" style="width: 100%;">
    <sue-input status="error" placeholder="Error" />
    <sue-input status="warning" placeholder="Warning" />
    <sue-input status="error" placeholder="Error with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input>
    <sue-input status="warning" placeholder="Warning with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input>
  </sue-space>
</template>
