<docs lang="zh-CN">
checkbox 不可用。
</docs>

<docs lang="en-US">
Disabled checkbox.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const checked1 = ref(false)
const checked2 = ref(false)
const checked3 = ref(true)
</script>

<template>
  <sue-checkbox v-model:checked="checked1" disabled />
  <br>
  <sue-checkbox v-model:checked="checked2" disabled indeterminate />
  <br>
  <sue-checkbox v-model:checked="checked3" disabled />
</template>
