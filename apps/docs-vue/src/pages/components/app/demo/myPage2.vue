<script setup lang="ts">
import { App } from '@sue/design-web-vue'

const { message, notification } = App.useApp()

function showMessage() {
  message.success('Success!')
}

function showNotification() {
  notification.info({
    title: 'Notification',
    description: 'Hello, Antdv Next!!',
  })
}
</script>

<template>
  <yc-space wrap>
    <yc-button type="primary" @click="showMessage">
      Message for only one
    </yc-button>
    <yc-button type="primary" @click="showNotification">
      Notification for bottomLeft
    </yc-button>
  </yc-space>
</template>
