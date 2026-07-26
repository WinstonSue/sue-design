<docs lang="zh-CN">
在 Antdv Next 规范中，操作按钮建议放在抽屉的右上角，可以使用 `extra` 属性来实现。
</docs>

<docs lang="en-US">
Extra actions should be placed at corner of drawer in Antdv Next, you can use `extra` prop for that.
</docs>

<script setup lang="ts">
import type { DrawerProps } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const open = shallowRef(false)
const placement = shallowRef<DrawerProps['placement']>('right')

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
    :size="500"
    title="Drawer with extra actions"
    :placement="placement"
    @close="onClose"
  >
    <template #extra>
      <yc-space>
        <yc-button @click="onClose">
          Cancel
        </yc-button>
        <yc-button type="primary" @click="onClose">
          OK
        </yc-button>
      </yc-space>
    </template>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
  </yc-drawer>
</template>
