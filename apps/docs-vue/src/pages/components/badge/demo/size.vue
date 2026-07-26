<docs lang="zh-CN">
可以设置有数字徽标的大小。
</docs>

<docs lang="en-US">
Set size of numeral Badge.
</docs>

<script setup lang="ts">
</script>

<template>
  <sue-space size="medium">
    <sue-badge size="medium" :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge size="small" :count="5">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
