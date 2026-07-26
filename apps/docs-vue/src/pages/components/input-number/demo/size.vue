<docs lang="zh-CN">
三种大小的数字输入框，当 size 分别为 `large`、`medium` 和 `small` 时，输入框高度为 `40px`、`32px` 和 `24px`。
</docs>

<docs lang="en-US">
There are three sizes available to a numeric input box: large (40px), medium (32px), and small (24px).
</docs>

<script setup lang="ts">
import { ref } from 'vue'

function onChange(value: number | null) {
  console.log('changed', value)
}

const value1 = ref(3)
const value2 = ref(3)
const value3 = ref(3)
</script>

<template>
  <sue-space wrap>
    <sue-input-number v-model:value="value1" size="large" :min="1" :max="100000" @change="onChange" />
    <sue-input-number v-model:value="value2" :min="1" :max="100000" @change="onChange" />
    <sue-input-number v-model:value="value3" size="small" :min="1" :max="100000" @change="onChange" />
  </sue-space>
</template>
