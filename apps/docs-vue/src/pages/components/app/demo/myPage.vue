<script setup lang="ts">
import { App } from '@w-sue/design-web-vue'

const { message, modal, notification } = App.useApp()

function showMessage() {
  message.success('Success!')
}

function showModal() {
  modal.warning({
    title: 'This is a warning message',
    content: 'some messages...some messages...',
  })
}

function showNotification() {
  notification.info({
    title: 'Notification topLeft',
    description: 'Hello, Sue Design!!',
    placement: 'topLeft',
  })
}
</script>

<template>
  <sue-space wrap>
    <sue-button type="primary" @click="showMessage">
      Open message
    </sue-button>
    <sue-button type="primary" @click="showModal">
      Open modal
    </sue-button>
    <sue-button type="primary" @click="showNotification">
      Open notification
    </sue-button>
  </sue-space>
</template>
