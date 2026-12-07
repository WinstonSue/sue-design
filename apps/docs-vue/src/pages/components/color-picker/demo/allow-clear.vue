<docs lang="zh-CN">
清除已选择的颜色。
</docs>

<docs lang="en-US">
Clear Color.
</docs>

<script setup lang="ts">
import type { ColorValueType } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const color = shallowRef<ColorValueType>('#1677ff')
</script>

<template>
  <sue-color-picker v-model:value="color" allow-clear />
</template>
