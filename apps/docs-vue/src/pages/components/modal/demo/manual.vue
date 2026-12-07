<docs lang="zh-CN">
通过返回的 instance 手动更新和关闭对话框。
</docs>

<docs lang="en-US">
Manually updating and destroying a modal through instance.
</docs>

<script setup lang="ts">
import { Modal } from '@w-sue/design-web-vue'

const [modal, ContextHolder] = Modal.useModal()
function countDown() {
  let secondsToGo = 5
  const instance = modal.success({
    title: 'This is a notification message',
    content: `This modal will be destroyed after ${secondsToGo} second.`,
  })

  const timer = setInterval(() => {
    secondsToGo -= 1
    instance.update({
      content: `This modal will be destroyed after ${secondsToGo} second.`,
    })
  }, 1000)

  setTimeout(() => {
    clearInterval(timer)
    instance.destroy()
  }, secondsToGo * 1000)
}
</script>

<template>
  <sue-button @click="countDown">
    Open modal to close in 5s
  </sue-button>
  <ContextHolder />
</template>
