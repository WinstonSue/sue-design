<script setup lang="ts">
import { App } from '@w-sue/design-web-vue'

const { message, notification } = App.useApp()

function showMessage() {
  message.success('Success!')
}

function showNotification() {
  notification.info({
    title: 'Notification',
    description: 'Hello, Sue Design!!',
  })
}
</script>

<template>
  <sue-space wrap>
    <sue-button type="primary" @click="showMessage">
      Message for only one
    </sue-button>
    <sue-button type="primary" @click="showNotification">
      Notification for bottomLeft
    </sue-button>
  </sue-space>
</template>
