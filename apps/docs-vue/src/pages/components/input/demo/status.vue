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
  <yc-space direction="vertical" style="width: 100%;">
    <yc-input status="error" placeholder="Error" />
    <yc-input status="warning" placeholder="Warning" />
    <yc-input status="error" placeholder="Error with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </yc-input>
    <yc-input status="warning" placeholder="Warning with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </yc-input>
  </yc-space>
</template>
