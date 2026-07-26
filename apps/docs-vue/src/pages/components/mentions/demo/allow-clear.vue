<docs lang="zh-CN">
自定义清除按钮。
</docs>

<docs lang="en-US">
Customize clear button.
</docs>

<script setup lang="ts">
import { CloseSquareFilled } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const value = ref('hello world')
const customAllowClear = {
  clearIcon: h(CloseSquareFilled),
}
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-mentions v-model:value="value" allow-clear />
    <yc-mentions v-model:value="value" :allow-clear="customAllowClear" />
    <yc-mentions v-model:value="value" allow-clear :rows="3" />
  </yc-flex>
</template>
