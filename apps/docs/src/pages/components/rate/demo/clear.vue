<docs lang="zh-CN">
支持允许或者禁用清除。
</docs>

<docs lang="en-US">
Support set allow to clear star when click again.
</docs>

<script lang="ts" setup>
import { ref } from 'vue'

const val = ref(3)
const val1 = ref(3)
</script>

<template>
  <yc-flex gap="middle" vertical>
    <yc-flex gap="middle">
      <yc-rate v-model:value="val" />
      <span>allowClear: true</span>
    </yc-flex>
    <yc-flex gap="middle">
      <yc-rate v-model:value="val1" :allow-clear="false" />
      <span>allowClear: false</span>
    </yc-flex>
  </yc-flex>
</template>
