<docs lang="zh-CN">
遮罩效果。
</docs>

<docs lang="en-US">
mask effect.
</docs>

<script setup lang="ts">
import { Modal } from '@sue/design-web-vue'

const modalConfig = {
  title: 'Title',
  content: 'Some contents...',
}

const [modal, ContextHolder] = Modal.useModal()

function showBlur() {
  modal.confirm({ ...modalConfig, mask: { blur: true } })
}

function showDimmed() {
  modal.confirm({ ...modalConfig, mask: { blur: false } })
}

function showNoMask() {
  modal.confirm({ ...modalConfig, mask: false })
}
</script>

<template>
  <yc-space>
    <yc-button @click="showBlur">
      blur
    </yc-button>
    <yc-button @click="showDimmed">
      Dimmed mask
    </yc-button>
    <yc-button @click="showNoMask">
      No mask
    </yc-button>
  </yc-space>
  <ContextHolder />
</template>
