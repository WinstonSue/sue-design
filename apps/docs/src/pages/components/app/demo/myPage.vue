<script setup lang="ts">
import { App } from '@sue/design-web-vue'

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
    description: 'Hello, Antdv Next!!',
    placement: 'topLeft',
  })
}
</script>

<template>
  <yc-space wrap>
    <yc-button type="primary" @click="showMessage">
      Open message
    </yc-button>
    <yc-button type="primary" @click="showModal">
      Open modal
    </yc-button>
    <yc-button type="primary" @click="showNotification">
      Open notification
    </yc-button>
  </yc-space>
</template>
