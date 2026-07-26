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
  <sue-flex vertical gap="small">
    <sue-flex vertical gap="small">
      <sue-progress :percent="percent" type="line" />
      <sue-progress :percent="percent" type="circle" />
    </sue-flex>
    <sue-space-compact>
      <sue-button @click="decline">
        <template #icon>
          <MinusOutlined />
        </template>
      </sue-button>
      <sue-button @click="increase">
        <template #icon>
          <PlusOutlined />
        </template>
      </sue-button>
    </sue-space-compact>
  </sue-flex>
</template>
