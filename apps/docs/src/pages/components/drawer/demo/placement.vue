<docs lang="zh-CN">
自定义位置，点击触发按钮抽屉从相应的位置滑出，点击遮罩区关闭。
</docs>

<docs lang="en-US">
The Drawer can appear from any edge of the screen.
</docs>

<script setup lang="ts">
import type { DrawerProps } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const open = shallowRef(false)
const placement = shallowRef<DrawerProps['placement']>('left')

function showDrawer() {
  open.value = true
}

function onClose() {
  open.value = false
}
</script>

<template>
  <yc-space>
    <yc-radio-group v-model:value="placement">
      <yc-radio value="top">
        top
      </yc-radio>
      <yc-radio value="right">
        right
      </yc-radio>
      <yc-radio value="bottom">
        bottom
      </yc-radio>
      <yc-radio value="left">
        left
      </yc-radio>
    </yc-radio-group>
    <yc-button type="primary" @click="showDrawer">
      Open
    </yc-button>
  </yc-space>
  <yc-drawer
    v-model:open="open"
    title="Basic Drawer"
    :placement="placement"
    :closable="false"
    @close="onClose"
  >
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </yc-drawer>
</template>
