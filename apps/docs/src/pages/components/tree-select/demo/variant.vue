<docs lang="zh-CN">
TreeSelect 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
</docs>

<docs lang="en-US">
Variants of TreeSelect, there are four variants: `outlined` `filled` `borderless` and `underlined`.
</docs>

<script setup lang="ts">
const style = {
  width: '100%',
  maxWidth: '100%',
}
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-tree-select :style="style" placeholder="Please select" variant="borderless" />
    <yc-tree-select :style="style" placeholder="Please select" variant="filled" />
    <yc-tree-select :style="style" placeholder="Please select" variant="outlined" />
    <yc-tree-select :style="style" placeholder="Please select" variant="underlined" />
  </yc-flex>
</template>
