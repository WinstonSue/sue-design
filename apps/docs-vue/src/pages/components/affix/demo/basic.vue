<docs lang="zh-CN">
最简单的用法。
</docs>

<docs lang="en-US">
The simplest usage.
</docs>

<script lang="ts" setup>
import { ref } from 'vue'

const top = ref(100)
const bottom = ref(100)
</script>

<template>
  <yc-affix :offset-top="top">
    <yc-button type="primary" @click="() => top = top + 10">
      Affix top
    </yc-button>
  </yc-affix>
  <br>
  <yc-affix :offset-bottom="bottom">
    <yc-button type="primary" @click="() => bottom = bottom + 10">
      Affix bottom
    </yc-button>
  </yc-affix>
</template>
