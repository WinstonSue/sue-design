<docs lang="zh-CN">
自定义尺寸。
</docs>

<docs lang="en-US">
Custom Size.
</docs>

<script setup lang="ts">
import { MinusOutlined, PlusOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const size = shallowRef(160)
const MIN_SIZE = 48
const MAX_SIZE = 300
function increase() {
  const fn = (prevSize: number) => {
    const newSize = prevSize + 10
    if (newSize >= MAX_SIZE) {
      return MAX_SIZE
    }
    return newSize
  }
  size.value = fn(size.value)
}

function decline() {
  const fn = (prevSize: number) => {
    const newSize = prevSize - 10
    if (newSize <= MIN_SIZE) {
      return MIN_SIZE
    }
    return newSize
  }
  size.value = fn(size.value)
}
</script>

<template>
  <sue-space-compact class="mb-16px">
    <sue-button :disabled="size <= MIN_SIZE" @click="decline">
      <template #icon>
        <MinusOutlined />
      </template>
      Smaller
    </sue-button>
    <sue-button :disabled="size >= MAX_SIZE" @click="increase">
      <template #icon>
        <PlusOutlined />
      </template>
      Larger
    </sue-button>
  </sue-space-compact>
  <sue-qrcode
    error-level="H"
    :size="size"
    :icon-size="size / 4"
    value="https://antdv-next.com/"
    icon="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
  />
</template>
