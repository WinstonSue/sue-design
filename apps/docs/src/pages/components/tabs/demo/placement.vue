<docs lang="zh-CN">
有四个位置，`tabPlacement="start|end|top|bottom"`。在移动端下，`start|end` 会自动切换成 `top`。
</docs>

<docs lang="en-US">
Tab's placement: start, end, top or bottom. Will auto switch to `top` in mobile.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

type TabPlacement = 'top' | 'bottom' | 'start' | 'end'

interface TabItem {
  key: string
  label: string
  content: string
}

const tabPlacement = ref<TabPlacement>('start')

const items: TabItem[] = Array.from({ length: 3 }).map((_, i) => {
  const id = String(i + 1)
  return {
    key: id,
    label: `Tab ${id}`,
    content: `Content of Tab ${id}`,
  }
})
</script>

<template>
  <yc-space style="margin-bottom: 24px;">
    Tab placement:
    <yc-radio-group v-model:value="tabPlacement">
      <yc-radio-button value="top">
        top
      </yc-radio-button>
      <yc-radio-button value="bottom">
        bottom
      </yc-radio-button>
      <yc-radio-button value="start">
        start
      </yc-radio-button>
      <yc-radio-button value="end">
        end
      </yc-radio-button>
    </yc-radio-group>
  </yc-space>
  <yc-tabs :tab-placement="tabPlacement" :items="items" />
</template>
