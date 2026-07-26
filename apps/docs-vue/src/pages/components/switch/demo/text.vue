<docs lang="zh-CN">
带有文字和图标。
</docs>

<docs lang="en-US">
With text and icon.
</docs>

<script setup lang="ts">
import { CheckOutlined, CloseOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const checked = shallowRef(true)
const checked1 = shallowRef(false)
const checked2 = shallowRef(true)
</script>

<template>
  <yc-space vertical>
    <yc-switch v-model:checked="checked" checked-children="开启" un-checked-children="关闭" />
    <yc-switch v-model:checked="checked1" checked-children="1" un-checked-children="0" />
    <yc-switch v-model:checked="checked2">
      <template #checkedChildren>
        <CheckOutlined />
      </template>
      <template #unCheckedChildren>
        <CloseOutlined />
      </template>
    </yc-switch>
  </yc-space>
</template>
