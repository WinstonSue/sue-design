<docs lang="zh-CN">
使用 `status` 为 TimePicker 添加状态，可选 `error` 或者 `warning`。
</docs>

<docs lang="en-US">
Add status to TimePicker with `status`, which could be `error` or `warning`.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-space vertical>
    <yc-time-picker status="error" />
    <yc-time-picker status="warning" />
    <yc-time-range-picker status="error" />
    <yc-time-range-picker status="warning" />
  </yc-space>
</template>
