<docs lang="zh-CN">
使用 `centered` 或类似 `style.top` 的样式来设置对话框位置。
</docs>

<docs lang="en-US">
You can use `centered`, `style.top` or other styles to set position of modal dialog.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const modalTopOpen = ref(false)
const modalCenterOpen = ref(false)
</script>

<template>
  <yc-space direction="vertical" :size="24">
    <yc-button type="primary" @click="modalTopOpen = true">
      Display a modal dialog at 20px to Top
    </yc-button>
    <yc-modal
      v-model:open="modalTopOpen"
      title="20px to Top"
      :style="{ top: '20px' }"
      @cancel="modalTopOpen = false"
    >
      <p>some contents...</p>
      <p>some contents...</p>
      <p>some contents...</p>
    </yc-modal>

    <yc-button type="primary" @click="modalCenterOpen = true">
      Vertically centered modal dialog
    </yc-button>
    <yc-modal
      v-model:open="modalCenterOpen"
      title="Vertically centered modal dialog"
      centered
      @cancel="modalCenterOpen = false"
    >
      <p>some contents...</p>
      <p>some contents...</p>
      <p>some contents...</p>
    </yc-modal>
  </yc-space>
</template>
