<docs lang="zh-CN">
使用 `status` 为 Select 添加状态，可选 `error` 或 `warning`。
</docs>

<docs lang="en-US">
Add status to Select with `status`, which could be `error` or `warning`.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-space vertical style="width: 100%">
    <yc-select status="error" style="width: 100%" />
    <yc-select status="warning" style="width: 100%" />
  </yc-space>
</template>
