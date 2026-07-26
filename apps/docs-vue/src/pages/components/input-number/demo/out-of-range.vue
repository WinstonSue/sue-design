<docs lang="zh-CN">
当通过受控将 `value` 超出边界时，提供警告样式。
</docs>

<docs lang="en-US">
Show warning style when `value` is out of range by control.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | number | null>('99')

function reset() {
  value.value = 99
}
</script>

<template>
  <sue-space>
    <sue-input-number v-model:value="value" :min="1" :max="10" />
    <sue-button type="primary" @click="reset">
      Reset
    </sue-button>
  </sue-space>
</template>
