<docs lang="zh-CN">
使用 `status` 为 Select 添加状态，可选 `error` 或 `warning`。
</docs>

<docs lang="en-US">
Add status to Select with `status`, which could be `error` or `warning`.
</docs>

<script setup lang="ts">
</script>

<template>
  <sue-space vertical style="width: 100%">
    <sue-select status="error" style="width: 100%" />
    <sue-select status="warning" style="width: 100%" />
  </sue-space>
</template>
