<docs lang="zh-CN">
通过 `open` 设置组件为受控模式，需要配合 `trigger` 一起使用。
</docs>

<docs lang="en-US">
Set the component to controlled mode through `open`, which need to be used together with `trigger`.
</docs>

<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const open = ref(true)
</script>

<template>
  <yc-switch v-model:checked="open" style="margin: 16px;" />
  <yc-float-button-group
    :open="open"
    trigger="click"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <yc-float-button />
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </yc-float-button>
  </yc-float-button-group>
  <yc-float-button-group
    :open="open"
    shape="square"
    trigger="click"
    style="inset-inline-end: 88px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <yc-float-button />
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </yc-float-button>
  </yc-float-button-group>
</template>
