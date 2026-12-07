<docs lang="zh-CN">
使用 style 和 class 来定义样式。
</docs>

<docs lang="en-US">
The style and class are available to customize Notification.
</docs>

<script setup lang="ts">
import { notification } from '@w-sue/design-web-vue'

const [api, ContextHolder] = notification.useNotification()

function openNotification() {
  api.open({
    title: 'Notification Title',
    description:
      'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
    class: 'custom-class',
    style: {
      width: '600px',
    },
  })
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openNotification">
    Open the notification box
  </sue-button>
</template>
