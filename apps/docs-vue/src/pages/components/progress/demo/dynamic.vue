<docs lang="zh-CN">
会动的进度条才是好进度条。
</docs>

<docs lang="en-US">
A dynamic progress bar is better.
</docs>

<script setup lang="ts">
import { MinusOutlined, PlusOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const percent = ref(0)

function increase() {
  percent.value = Math.min(100, percent.value + 10)
}

function decline() {
  percent.value = Math.max(0, percent.value - 10)
}
</script>

<template>
  <yc-flex vertical gap="small">
    <yc-flex vertical gap="small">
      <yc-progress :percent="percent" type="line" />
      <yc-progress :percent="percent" type="circle" />
    </yc-flex>
    <yc-space-compact>
      <yc-button @click="decline">
        <template #icon>
          <MinusOutlined />
        </template>
      </yc-button>
      <yc-button @click="increase">
        <template #icon>
          <PlusOutlined />
        </template>
      </yc-button>
    </yc-space-compact>
  </yc-flex>
</template>
