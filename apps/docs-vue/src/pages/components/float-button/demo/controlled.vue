<docs lang="zh-CN">
通过 `open` 设置组件为受控模式，需要配合 `trigger` 一起使用。
</docs>

<docs lang="en-US">
Set the component to controlled mode through `open`, which need to be used together with `trigger`.
</docs>

<script setup lang="ts">

import { Headset, MessageSquare } from '@lucide/vue'
import { ref } from 'vue'

const open = ref(true)
</script>

<template>
  <sue-switch v-model:checked="open" style="margin: 16px;" />
  <sue-float-button-group
    :open="open"
    trigger="click"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <Headset  />
    </template>
    <sue-float-button />
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <MessageSquare  />
      </template>
    </sue-float-button>
  </sue-float-button-group>
  <sue-float-button-group
    :open="open"
    shape="square"
    trigger="click"
    style="inset-inline-end: 88px;"
  >
    <template #icon>
      <Headset  />
    </template>
    <sue-float-button />
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <MessageSquare  />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>
