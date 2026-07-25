<docs lang="zh-CN">
设置抽屉加载状态。
</docs>

<docs lang="en-US">
Set the loading status of Drawer.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
const loading = shallowRef(true)

function showLoading() {
  open.value = true
  loading.value = true

  // Simple loading mock. You should add cleanup logic in real world.
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
</script>

<template>
  <yc-button type="primary" @click="showLoading">
    Open Drawer
  </yc-button>
  <yc-drawer
    v-model:open="open"
    closable
    destroy-on-hidden
    placement="right"
    :loading="loading"
  >
    <template #title>
      <p class="m-0">
        Loading Drawer
      </p>
    </template>
    <yc-button type="primary" style="margin-bottom: 16px" @click="showLoading">
      Reload
    </yc-button>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </yc-drawer>
</template>
