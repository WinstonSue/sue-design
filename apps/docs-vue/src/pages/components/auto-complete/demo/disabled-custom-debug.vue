<docs lang="zh-CN">
禁用自定义输入组件 Debug。
</docs>

<docs lang="en-US">
Disabled custom input debug.
</docs>

<script setup lang="ts">
</script>

<template>
  <sue-flex :gap="12" wrap>
    <sue-input disabled placeholder="Regular Input" />
    <sue-auto-complete disabled>
      <sue-textarea disabled />
    </sue-auto-complete>
    <sue-select disabled :options="[]" />
  </sue-flex>
</template>
