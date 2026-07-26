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
  <sue-flex vertical gap="middle">
    <sue-flex v-for="size in sizes" :key="size" gap="small">
      <sue-select
        value="centered"
        :options="[{ value: 'centered' }]"
        :size="size"
        style="width: 200px"
      />
      <sue-auto-complete value="centered" :size="size" style="width: 200px" />
    </sue-flex>
  </sue-flex>
</template>
