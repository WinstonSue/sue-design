<docs lang="zh-CN">
可以设置有数字徽标的大小。
</docs>

<docs lang="en-US">
Set size of numeral Badge.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-space size="medium">
    <yc-badge size="medium" :count="5">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge size="small" :count="5">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
  </yc-space>
</template>
