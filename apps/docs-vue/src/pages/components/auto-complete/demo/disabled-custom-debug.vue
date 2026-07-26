<docs lang="zh-CN">
禁用自定义输入组件 Debug。
</docs>

<docs lang="en-US">
Disabled custom input debug.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-flex :gap="12" wrap>
    <yc-input disabled placeholder="Regular Input" />
    <yc-auto-complete disabled>
      <yc-textarea disabled />
    </yc-auto-complete>
    <yc-select disabled :options="[]" />
  </yc-flex>
</template>
