<docs lang="zh-CN">
遮罩效果，默认 `blur`。
</docs>

<docs lang="en-US">
mask effect, default `blur`.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

type MaskType = 'blur' | 'dimmed' | 'none'
interface DrawerConfig {
  type: MaskType
  mask: boolean | { blur: boolean }
  title: string
}

const drawerList: DrawerConfig[] = [
  { type: 'blur', mask: true, title: 'Default blur' },
  { type: 'dimmed', mask: { blur: false }, title: 'Dimmed mask' },
  { type: 'none', mask: false, title: 'No mask' },
]

const open = shallowRef<false | MaskType>(false)

function showDrawer(type: MaskType) {
  open.value = type
}

function onClose() {
  open.value = false
}
</script>

<template>
  <yc-space wrap>
    <template v-for="item in drawerList" :key="item.type">
      <yc-button @click="showDrawer(item.type)">
        {{ item.title }}
      </yc-button>
      <yc-drawer
        :open="open === item.type"
        title="Drawer blur"
        placement="right"
        :mask="item.mask"
        @close="onClose"
      >
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
      </yc-drawer>
    </template>
  </yc-space>
</template>
