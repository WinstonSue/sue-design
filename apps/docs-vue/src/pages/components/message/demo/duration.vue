<docs lang="zh-CN">
自定义时长 `10s`，默认时长为 `3s`。
</docs>

<docs lang="en-US">
Customize message display duration from default `3s` to `10s`.
</docs>

<script setup lang="ts">
import { message } from '@w-sue/design-web-vue'

const [messageApi, ContextHolder] = message.useMessage()

function success() {
  messageApi.open({
    type: 'success',
    content: 'This is a prompt message for success, and it will disappear in 10 seconds',
    duration: 10,
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button @click="success">
    Customized display duration
  </sue-button>
</template>
