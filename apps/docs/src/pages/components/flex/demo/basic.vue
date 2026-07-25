<docs lang="zh-CN">
  最基本的用法。
</docs>

<docs lang="en-US">
  The basic usage.
</docs>

<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { ref } from 'vue'

const value = ref('horizontal')
const baseStyle: CSSProperties = {
  width: '25%',
  height: '54px',
}
</script>

<template>
  <yc-flex gap="middle" vertical>
    <yc-radio-group v-model:value="value">
      <yc-radio value="horizontal">
        horizontal
      </yc-radio>
      <yc-radio value="vertical">
        vertical
      </yc-radio>
    </yc-radio-group>
    <yc-flex :vertical="value === 'vertical'">
      <div
        v-for="(item, index) in new Array(4)"
        :key="item"
        :style="{ ...baseStyle, background: `${index % 2 ? '#1677ff' : '#1677ffbf'}` }"
      />
    </yc-flex>
  </yc-flex>
</template>
