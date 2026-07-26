<docs lang="zh-CN">
在 Drawer body 内使用 Flex `full -> fill + fixed`，实现底部操作区固定、中间内容可滚动。
</docs>

<docs lang="en-US">
Use Flex `full -> fill + fixed` inside Drawer body when the design shows a bottom action area and scrollable main content.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)

function showDrawer() {
  open.value = true
}

function onClose() {
  open.value = false
}
</script>

<template>
  <yc-button type="primary" @click="showDrawer">
    Open
  </yc-button>
  <yc-drawer
    v-model:open="open"
    title="Drawer with bottom actions"
    :size="480"
    @close="onClose"
  >
    <yc-flex vertical container="full">
      <yc-flex
        container="fill"
        style="overflow: auto; padding: 24px;"
      >
        <p v-for="index in 20" :key="index">
          Scrollable content line {{ index }}
        </p>
      </yc-flex>
      <yc-flex
        container="fixed"
        justify="flex-end"
        style="padding: 8px 24px; border-top: 1px solid var(--yc-color-split);"
      >
        <yc-space>
          <yc-button @click="onClose">
            Cancel
          </yc-button>
          <yc-button type="primary" @click="onClose">
            Submit
          </yc-button>
        </yc-space>
      </yc-flex>
    </yc-flex>
  </yc-drawer>
</template>
