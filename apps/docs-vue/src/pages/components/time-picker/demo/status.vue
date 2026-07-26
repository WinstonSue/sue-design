<docs lang="zh-CN">
使用 `status` 为 TimePicker 添加状态，可选 `error` 或者 `warning`。
</docs>

<docs lang="en-US">
Add status to TimePicker with `status`, which could be `error` or `warning`.
</docs>

<script setup lang="ts">
</script>

<template>
  <sue-space vertical>
    <sue-time-picker status="error" />
    <sue-time-picker status="warning" />
    <sue-time-range-picker status="error" />
    <sue-time-range-picker status="warning" />
  </sue-space>
</template>
