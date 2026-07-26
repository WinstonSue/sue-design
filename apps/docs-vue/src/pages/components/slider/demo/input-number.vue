<docs lang="zh-CN">
和 [数字输入框](/components/input-number-cn) 组件保持同步。
</docs>

<docs lang="en-US">
Synchronize with [InputNumber](/components/input-number/) component.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const inputValue = ref<number>(1)
const inputValueDecimal = ref<number>(0)
</script>

<template>
  <yc-space style="width: 100%" vertical>
    <yc-row>
      <yc-col :span="12">
        <yc-slider
          v-model:value="inputValue"
          :min="1"
          :max="20"
        />
      </yc-col>
      <yc-col :span="4">
        <yc-input-number
          v-model:value="inputValue"
          :min="1"
          :max="20"
          style="margin: 0 16px"
        />
      </yc-col>
    </yc-row>
    <yc-row>
      <yc-col :span="12">
        <yc-slider
          v-model:value="inputValueDecimal"
          :min="0"
          :max="1"
          :step="0.01"
        />
      </yc-col>
      <yc-col :span="4">
        <yc-input-number
          v-model:value="inputValueDecimal"
          :min="0"
          :max="1"
          style="margin: 0 16px"
          :step="0.01"
        />
      </yc-col>
    </yc-row>
  </yc-space>
</template>
