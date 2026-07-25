<docs lang="zh-CN">
基础弹框。
</docs>

<docs lang="en-US">
Basic modal.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
</script>

<template>
  <yc-flex gap="small">
    <yc-button type="primary" @click="open = true">
      Open Modal
    </yc-button>
  </yc-flex>
  <yc-modal
    v-model:open="open"
    title="Basic Modal"
    :closable="{ 'aria-label': 'Custom Close Button' }"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </yc-modal>
</template>
