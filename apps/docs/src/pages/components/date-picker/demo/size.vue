<docs lang="zh-CN">
三种大小的输入框，若不设置，则为 `middle`。
</docs>

<docs lang="en-US">
The input box comes in three sizes: small, medium and large. The `medium` size will be used if `size` is omitted.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

type SizeType = 'large' | 'medium' | 'small'

const size = shallowRef<SizeType>('medium')
</script>

<template>
  <yc-space vertical :size="12">
    <yc-radio-group v-model:value="size">
      <yc-radio-button value="large">
        Large
      </yc-radio-button>
      <yc-radio-button value="medium">
      medium
    </yc-radio-button>
      <yc-radio-button value="small">
        Small
      </yc-radio-button>
    </yc-radio-group>
    <yc-date-picker :size="size" />
    <yc-date-picker :size="size" picker="month" />
    <yc-range-picker :size="size" />
    <yc-date-picker :size="size" picker="week" />
  </yc-space>
</template>
