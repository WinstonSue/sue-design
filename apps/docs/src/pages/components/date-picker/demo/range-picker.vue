<docs lang="zh-CN">
通过设置 `picker` 属性，指定范围选择器类型。
</docs>

<docs lang="en-US">
Set range picker type by `picker` prop.
</docs>

<script lang="ts" setup>
import { shallowRef } from 'vue'

const date = shallowRef()
const week = shallowRef()
const month = shallowRef()
const quarter = shallowRef()
const year = shallowRef()
</script>

<template>
  <yc-space vertical :size="12">
    <yc-range-picker v-model:value="date" />
    <yc-range-picker v-model:value="date" show-time />
    <yc-range-picker v-model:value="week" picker="week" />
    <yc-range-picker v-model:value="month" picker="month" />
    <yc-range-picker v-model:value="quarter" picker="quarter" />
    <yc-range-picker
      :id="{ start: 'startInput', end: 'endInput' }"
      v-model:value="year"
      picker="year"
      @focus="(_, info) => {
        console.log('Focus:', info.range)
      }"
      @blur="(_, info) => {
        console.log('Blur:', info.range)
      }"
    />
  </yc-space>
</template>
