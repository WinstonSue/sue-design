<docs lang="zh-CN">
自定义清除按钮。
</docs>

<docs lang="en-US">
Customize clear button.
</docs>

<script setup lang="ts">

import { SquareX } from '@lucide/vue'
import { h, ref } from 'vue'

const value = ref('hello world')
const customAllowClear = {
  clearIcon: h(SquareX),
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-mentions v-model:value="value" allow-clear />
    <sue-mentions v-model:value="value" :allow-clear="customAllowClear" />
    <sue-mentions v-model:value="value" allow-clear :rows="3" />
  </sue-flex>
</template>
