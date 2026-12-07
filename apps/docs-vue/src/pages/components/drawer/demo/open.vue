<docs lang="zh-CN">
通过 `Drawer.open` 命令式打开普通抽屉，并使用返回实例更新和关闭。
</docs>

<docs lang="en-US">
Open a regular drawer imperatively with `Drawer.open`, then update and destroy it from the returned instance.
</docs>

<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

function openDrawer() {
  const instance = Drawer.open({
    title: 'Static Drawer',
    content: 'This drawer is created by Drawer.open().',
  })

  setTimeout(() => {
    instance.update(prevConfig => ({
      ...prevConfig,
      title: 'Updated Static Drawer',
      content: 'The content was updated by instance.update().',
    }))
  }, 1000)

  setTimeout(() => {
    instance.destroy()
  }, 2500)
}
</script>

<template>
  <sue-button type="primary" @click="openDrawer">
    Open with Drawer.open
  </sue-button>
</template>
