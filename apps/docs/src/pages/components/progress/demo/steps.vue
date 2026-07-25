<docs lang="zh-CN">
带步骤的进度条。
</docs>

<docs lang="en-US">
A progress bar with steps.
</docs>

<script setup lang="ts">
import { green, red } from '@ant-design/colors'
</script>

<template>
  <yc-flex gap="small" vertical>
    <yc-progress :percent="50" :steps="3" />
    <yc-progress :percent="30" :steps="5" />
    <yc-progress :percent="100" :steps="5" size="small" :stroke-color="green[6]" />
    <yc-progress :percent="60" :steps="5" :stroke-color="[green[6]!, green[6]!, red[5]!]" />
  </yc-flex>
</template>
