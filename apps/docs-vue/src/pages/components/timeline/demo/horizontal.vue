<docs lang="zh-CN">
水平方向的时间线。
</docs>

<docs lang="en-US">
Horizontal layout.
</docs>

<script setup lang="ts">
const items = [
  {
    content: 'Init',
  },
  {
    content: 'Start',
  },
  {
    content: 'Pending',
  },
  {
    content: 'Complete',
  },
]
</script>

<template>
  <sue-flex vertical>
    <sue-timeline mode="start" orientation="horizontal" :items="items" />
    <sue-divider />
    <sue-timeline mode="right" orientation="horizontal" :items="items" />
    <sue-divider />
    <sue-timeline mode="alternate" orientation="horizontal" :items="items" />
  </sue-flex>
</template>
