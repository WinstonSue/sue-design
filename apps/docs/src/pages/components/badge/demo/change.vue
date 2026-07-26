<docs lang="zh-CN">
展示动态变化的效果。
</docs>

<docs lang="en-US">
The count will be animated as it changes.
</docs>

<script setup lang="ts">
import { MinusOutlined, PlusOutlined, QuestionOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const count = ref(5)
const show = ref(true)

function increase() {
  count.value++
}

function decline() {
  let newCount = count.value - 1
  if (newCount < 0) {
    newCount = 0
  }
  count.value = newCount
}

function random() {
  const newCount = Math.floor(Math.random() * 100)
  count.value = newCount
}
</script>

<template>
  <yc-space vertical>
    <yc-space size="large">
      <yc-badge :count="count">
        <yc-avatar shape="square" size="large" />
      </yc-badge>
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
        <yc-button @click="random">
          <template #icon>
            <QuestionOutlined />
          </template>
        </yc-button>
      </yc-space-compact>
    </yc-space>
    <yc-space size="large">
      <yc-badge :dot="show">
        <yc-avatar shape="square" size="large" />
      </yc-badge>
      <yc-switch v-model:checked="show" />
    </yc-space>
  </yc-space>
</template>
