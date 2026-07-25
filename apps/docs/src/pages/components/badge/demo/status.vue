<docs lang="zh-CN">
用于表示状态的小圆点。
</docs>

<docs lang="en-US">
Standalone badge with status.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-space>
    <yc-badge status="success" />
    <yc-badge status="error" />
    <yc-badge status="default" />
    <yc-badge status="processing" />
    <yc-badge status="warning" />
  </yc-space>
  <br>
  <yc-space vertical>
    <yc-badge status="success" text="Success" />
    <yc-badge status="error" text="Error" />
    <yc-badge status="default" text="Default" />
    <yc-badge status="processing" text="Processing" />
    <yc-badge status="warning" text="Warning" />
  </yc-space>
</template>
