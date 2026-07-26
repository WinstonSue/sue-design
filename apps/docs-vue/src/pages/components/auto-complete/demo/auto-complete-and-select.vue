<docs lang="zh-CN">
debug demo
</docs>

<docs lang="en-US">
debug demo
</docs>

<script setup lang="ts">
const sizes = ['small', 'medium', 'large'] as const
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-flex v-for="size in sizes" :key="size" gap="small">
      <yc-select
        value="centered"
        :options="[{ value: 'centered' }]"
        :size="size"
        style="width: 200px"
      />
      <yc-auto-complete value="centered" :size="size" style="width: 200px" />
    </yc-flex>
  </yc-flex>
</template>
