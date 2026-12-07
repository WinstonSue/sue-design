<docs lang="zh-CN">
自定义 `Modal.confirm` 的页脚渲染函数，支持在原有确认按钮基础上进行扩展。
</docs>

<docs lang="en-US">
Customize the `Modal.confirm` footer render function to extend the default confirmation buttons.
</docs>

<script setup lang="ts">
import { Button, Modal } from '@w-sue/design-web-vue'
import { h } from 'vue'

function handleConfirm() {
  Modal.confirm({
    title: 'Confirm',
    content: 'Bla bla ...',
    footer: ({ extra }: any) => {
      return [
        h(Button, undefined, { default: () => 'Custom Button' }),
        h(extra.OkBtn),
        h(extra.CancelBtn),
      ]
    },
  })
}
</script>

<template>
  <sue-button type="primary" @click="handleConfirm">
    Open Modal Confirm
  </sue-button>
</template>
