<docs lang="zh-CN">
大图使用 placeholder 渐进加载。
</docs>

<docs lang="en-US">
Progressive when large image loading.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const random = shallowRef(Date.now())

function setRandom() {
  random.value = Date.now()
}
</script>

<template>
  <sue-space :size="12">
    <sue-image :width="200" alt="basic image" :src="`/demo/placeholder.svg`">
      <template #placeholder>
        <sue-image
          :preview="false"
          alt="placeholder image"
          src="/demo/placeholder.svg"
          :width="200"
        />
      </template>
    </sue-image>
    <sue-button
      type="primary"
      @click="setRandom"
    >
      Reload
    </sue-button>
  </sue-space>
</template>
