<docs lang="zh-CN">
通过 `value` 和 `onChange` 设置组件为受控模式，如果通过 `onChangeComplete` 受控则会锁定展示颜色。
</docs>

<docs lang="en-US">
Set the component to controlled mode. Will lock the display color if controlled by `onChangeComplete`.
</docs>

<script setup lang="ts">
import type { Color, ColorValueType } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

const color = shallowRef<ColorValueType>('#1677ff')

function handleChangeComplete(value: Color) {
  color.value = value
}
</script>

<template>
  <sue-space>
    <sue-color-picker v-model:value="color" />
    <sue-color-picker :value="color" @change-complete="handleChangeComplete" />
  </sue-space>
</template>
