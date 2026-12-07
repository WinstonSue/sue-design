<docs lang="zh-CN">
通过 `Drawer.useDrawer` 创建支持读取 context 的 `contextHolder`，适合在业务流程中命令式打开并更新抽屉。
</docs>

<docs lang="en-US">
Use `Drawer.useDrawer` to create a context-aware `contextHolder` and open or update drawers imperatively in a workflow.
</docs>

<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

const [drawer, ContextHolder] = Drawer.useDrawer()

function openDrawer() {
  const instance = drawer.open({
    title: 'Hook Drawer',
    content: 'Loading details...',
  })

  setTimeout(() => {
    instance.update({
      title: 'Hook Drawer Updated',
      content: 'Details loaded.',
    })

    setTimeout(() => {
      instance.destroy()
    }, 1000)
  }, 1000)
}
</script>

<template>
  <ContextHolder />
  <sue-button type="primary" @click="openDrawer">
    Open with hooks
  </sue-button>
</template>
