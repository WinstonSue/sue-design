<docs lang="zh-CN">
用于配置一些固定组合。
</docs>

<docs lang="en-US">
Using pre & post tabs example.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const value1 = ref(100)
</script>

<template>
  <sue-space vertical>
    <sue-input-number v-model:value="value1" addon-before="+" addon-after="$" />
  </sue-space>
</template>
